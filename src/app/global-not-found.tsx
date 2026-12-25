import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SiteDocument } from "@/components/site-shell";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "@/views/not-found";
import "./globals.css";

// The 404 page for any address that does not exist outside /ar. With one root
// layout per language there is no single layout to build it from, so Next.js
// asks for a complete document here (see `globalNotFound` in next.config.ts).
// It is written out as /404.html. Addresses under /ar get their own page, from
// src/app/(ar)/ar/[...missing]. Cloudflare serves whichever is nearest to the address.

const t = getDictionary("en");

export const metadata: Metadata = {
  title: `${t.notFound.title} | ${t.site.name}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <SiteDocument locale="en" fontClassName={`${GeistSans.variable} ${GeistMono.variable}`}>
      <NotFoundView locale="en" />
    </SiteDocument>
  );
}
