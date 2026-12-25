import { SiteLink as Link } from "@/components/site-link";
import { buttonClass } from "@/components/ui";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/** What a visitor sees at an address that does not exist, in either language. */
export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="container-site py-24 lg:py-36">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="mt-4 text-title font-semibold">{t.notFound.heading}</h1>
      <p className="mt-6 max-w-[52ch] text-lead text-muted">{t.notFound.body}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href={localePath(locale, "/")} className={buttonClass("primary")}>
          {t.notFound.home}
        </Link>
        <Link href={localePath(locale, "/work")} className={buttonClass("secondary")}>
          {t.actions.seeWork}
        </Link>
        <Link href={localePath(locale, "/contact")} className={buttonClass("secondary")}>
          {t.nav.contact}
        </Link>
      </div>
    </div>
  );
}
