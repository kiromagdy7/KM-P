// The only code that runs on the server. The pages are static files that
// Cloudflare serves directly; this Worker runs for /api/* (see wrangler.jsonc)
// and counts how often visitors use each way of getting in touch.
//
// Counts live in one table, one row per day, event and page:
//   contact_clicks (day, event, page, count)
// See them in the Cloudflare dashboard: Durable Objects > ContactClicks > Data Studio.

import { contactEventPath, contactEvents, type ContactEvent } from "../src/lib/contact-events";

// Just the parts of the Cloudflare runtime used here.
interface Fetcher {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}
interface Env {
  ASSETS: Fetcher;
  CONTACT_CLICKS: { idFromName(name: string): unknown; get(id: unknown): Fetcher };
}
interface DurableObjectState {
  storage: { sql: { exec(query: string, ...values: (string | number)[]): unknown } };
}

const maxBodyLength = 300;

function readClick(body: string): { event: ContactEvent; page: string } | null {
  if (body.length > maxBodyLength) return null;
  try {
    const { event, page } = JSON.parse(body) as { event?: unknown; page?: unknown };
    const known = contactEvents.find((name) => name === event);
    // Page addresses on this site are lowercase letters, digits and dashes.
    if (!known || typeof page !== "string" || !/^\/[a-z0-9/-]*$/.test(page)) return null;
    return { event: known, page };
  } catch {
    return null;
  }
}

async function countClick(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });

  const { origin } = new URL(request.url);
  if (request.headers.get("Origin") !== origin) return new Response(null, { status: 403 });

  const click = readClick(await request.text());
  if (!click) return new Response(null, { status: 400 });

  // Only count pages that exist, so made-up addresses cannot fill the table.
  const page = await env.ASSETS.fetch(new Request(origin + click.page, { method: "HEAD" }));
  if (page.status !== 200) return new Response(null, { status: 400 });

  const counter = env.CONTACT_CLICKS.get(env.CONTACT_CLICKS.idFromName("site"));
  return counter.fetch(`${origin}/count`, { method: "POST", body: JSON.stringify(click) });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (new URL(request.url).pathname === contactEventPath) return countClick(request, env);
    return env.ASSETS.fetch(request);
  },
};

export default worker;

/** Holds the counts. A single instance handles every click in turn, so none is lost. */
export class ContactClicks {
  private readonly sql: DurableObjectState["storage"]["sql"];

  constructor(state: DurableObjectState) {
    this.sql = state.storage.sql;
    this.sql.exec(
      `CREATE TABLE IF NOT EXISTS contact_clicks (
        day TEXT NOT NULL,
        event TEXT NOT NULL,
        page TEXT NOT NULL,
        count INTEGER NOT NULL,
        PRIMARY KEY (day, event, page)
      )`,
    );
  }

  async fetch(request: Request): Promise<Response> {
    const { event, page } = (await request.json()) as { event: ContactEvent; page: string };
    // Days follow Cairo time. The Canadian format is the one written YYYY-MM-DD.
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(new Date());
    this.sql.exec(
      `INSERT INTO contact_clicks (day, event, page, count) VALUES (?, ?, ?, 1)
       ON CONFLICT (day, event, page) DO UPDATE SET count = count + 1`,
      day,
      event,
      page,
    );
    return new Response(null, { status: 204 });
  }
}
