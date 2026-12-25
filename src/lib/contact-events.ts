// The ways a visitor can get in touch that are counted. Used by the page that
// reports them (components/contact-tracker.tsx) and the Worker that counts them
// (worker/index.ts), so the two always agree.

export const contactEvents = ["whatsapp", "call", "email", "form", "cv"] as const;

export type ContactEvent = (typeof contactEvents)[number];

export const contactEventPath = "/api/contact-event";

/**
 * Reports one contact action. Sends only the kind of action and the page it
 * happened on: no cookies, no personal data. `sendBeacon` still delivers when
 * the click takes the visitor away from the page.
 */
export function trackContact(event: ContactEvent) {
  // The Worker that counts does not run under `next dev`.
  if (process.env.NODE_ENV !== "production") return;
  try {
    navigator.sendBeacon(contactEventPath, JSON.stringify({ event, page: window.location.pathname }));
  } catch {
    // Counting must never get in the way of contacting.
  }
}
