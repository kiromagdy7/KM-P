import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "@/views/not-found";

// The Arabic 404 page: any address under /ar that no other page answers to.
//
// The build writes it once, as /ar/404.html, and Cloudflare serves that file
// with a 404 status. In `next dev` there is no such file, so this route catches
// the address itself, and the page is the one a visitor gets on the live site.
// The English one is in src/app/global-not-found.tsx.

export const metadata: Metadata = {
  title: getDictionary("ar").notFound.title,
  robots: { index: false, follow: true },
};

export function generateStaticParams() {
  return [{ missing: ["404"] }];
}

export default function ArabicNotFound() {
  return <NotFoundView locale="ar" />;
}
