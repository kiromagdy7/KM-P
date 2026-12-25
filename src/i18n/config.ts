// Languages the site is published in. English lives at the root ("/work"),
// Arabic under "/ar" ("/ar/work"). Every page exists in both.

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const localeInfo: Record<Locale, { dir: "ltr" | "rtl"; openGraph: string; nativeName: string }> = {
  en: { dir: "ltr", openGraph: "en_US", nativeName: "English" },
  ar: { dir: "rtl", openGraph: "ar_EG", nativeName: "العربية" },
};

/**
 * Turns a language-neutral path into the address for one language.
 *   localePath("ar", "/work")   -> "/ar/work"
 *   localePath("ar", "/")       -> "/ar"
 *   localePath("ar", "/#about") -> "/ar#about"
 *   localePath("en", "/work")   -> "/work"
 */
export function localePath(locale: Locale, path: string) {
  if (locale === "en") return path;
  if (path === "/") return "/ar";
  if (path.startsWith("/#")) return `/ar${path.slice(1)}`;
  return `/ar${path}`;
}

/** Addresses the two 404 pages are built under. Each one switches to the other. */
const notFoundPaths = ["/404", "/_not-found", "/ar/404"];

/** The same page in the other language, given the address currently open. */
export function switchLocalePath(pathname: string) {
  const arabic = pathname === "/ar" || pathname.startsWith("/ar/");
  if (notFoundPaths.includes(pathname)) return arabic ? "/404" : "/ar/404";
  if (arabic) return pathname.slice(3) || "/";
  return pathname === "/" ? "/ar" : `/ar${pathname}`;
}

/** The forms a counted word takes. English needs two; Arabic changes for 1, 2, 3 to 10, and 11 to 99. */
export type CountForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** A number with its word in the right form: 15 -> "15 projects" / "15 مشروعاً". */
export function countOf(locale: Locale, count: number, forms: CountForms) {
  return fill(forms[new Intl.PluralRules(locale).select(count)] ?? forms.other, { count });
}

/** A calendar date written out: 2026-12-24 -> "24 December 2026" / "24 ديسمبر 2026". */
export function formatDate(locale: Locale, date: string) {
  const format = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  return format.format(new Date(date));
}

/** Fills {placeholders} in a dictionary string: fill("All {count} projects", { count: 10 }). */
export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));
}
