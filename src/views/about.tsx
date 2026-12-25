import type { Metadata } from "next";
import { ArrowRight, Download } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { GoogleRating } from "@/components/reviews";
import { SiteImage } from "@/components/site-image";
import { SiteLink as Link } from "@/components/site-link";
import { buttonClass, Section } from "@/components/ui";
import { getAbout } from "@/content/about";
import { site, whatsappUrl } from "@/content/site";
import { getProject } from "@/content/work";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { breadcrumbJsonLd, pageMetadata, personJsonLd, profilePageJsonLd } from "@/lib/seo";

export function aboutMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.meta.aboutTitle, description: t.meta.aboutDescription, path: "/about" });
}

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { inUse, credentials, stack } = getAbout(locale);

  const trail = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.about, path: "/about" },
  ];

  return (
    <>
      <JsonLd data={[personJsonLd(locale), profilePageJsonLd(locale), breadcrumbJsonLd(locale, trail)]} />

      <header className="container-site pt-10 pb-20 lg:pt-14 lg:pb-24">
        <Breadcrumbs locale={locale} trail={trail} />

        <div className="mt-8 grid gap-12 md:grid-cols-[minmax(0,1fr)_16rem] lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
          <div>
            <h1 className="animate-rise text-title font-semibold">{t.about.title}</h1>
            <p className="mt-7 max-w-[60ch] animate-rise text-lead [animation-delay:90ms]">{t.home.aboutLead}</p>
            <p className="mt-5 max-w-[60ch] animate-rise text-lead text-muted [animation-delay:160ms]">{t.about.body}</p>
            <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:230ms]">
              <a href={whatsappUrl(t.site.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
                <WhatsAppIcon className="size-4" />
                {t.actions.chatOnWhatsapp}
              </a>
              <a href={site.cv} download className={buttonClass("secondary")}>
                <Download className="size-4" aria-hidden />
                {t.actions.downloadCvPdf}
              </a>
            </div>
          </div>

          <div className="w-full max-w-[20rem] animate-rise self-start overflow-hidden rounded-lg bg-white [animation-delay:200ms]">
            <SiteImage
              src="/images/kirollos-magdy.webp"
              alt={t.hero.portraitAlt}
              sizes="(min-width: 64rem) 20rem, (min-width: 48rem) 16rem, 20rem"
              eager
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        <dl className="mt-14 grid animate-rise gap-x-8 gap-y-6 [animation-delay:300ms] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {t.about.facts.map((fact) => (
            <div key={fact.label} className="border-t border-line pt-4">
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Section title={t.about.inUseTitle} lede={t.about.inUseLede} aside={<GoogleRating locale={locale} stacked />}>
        <Stagger as="ul" className="border-t border-line">
          {inUse.map(({ project: slug, note }) => {
            const project = getProject(locale, slug);
            if (!project) throw new Error(`No project "${slug}". Check src/content/about.ts.`);
            return (
              <StaggerItem as="li" key={slug} className="border-b border-line">
                <Link
                  href={localePath(locale, `/work/${slug}`)}
                  className="group grid gap-2 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_auto] sm:items-baseline sm:gap-8"
                >
                  <h3 className="text-xl font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="leading-relaxed text-muted">{note}</p>
                  <ArrowRight
                    className="hidden size-5 self-center text-muted transition-[translate,color] duration-300 group-hover:translate-x-1.5 group-hover:text-accent sm:block rtl:-scale-x-100 rtl:group-hover:-translate-x-1.5"
                    aria-hidden
                  />
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Section>

      <Section title={t.about.certificates}>
        <Reveal>
          <ul className="border-t border-line">
            {credentials.map((credential) => (
              <li key={credential.title} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <div>
                  <p className="font-medium">{credential.title}</p>
                  <p className="mt-1 text-sm text-muted">{credential.issuer}</p>
                </div>
                <span className="font-mono text-sm text-muted tabular-nums">{credential.year}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section title={t.about.tools} lede={t.about.toolsLede}>
        <Reveal>
          <dl className="border-t border-line">
            {stack.map((group) => (
              <div key={group.area} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-sm text-muted sm:pt-0.5">{group.area}</dt>
                {/* Tool names are English; keep them reading left to right on the Arabic page. */}
                <dd dir="ltr" className="leading-relaxed rtl:text-right">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Section>

      <CtaBand locale={locale} heading={t.work.ctaHeading} body={t.work.ctaBody} />
    </>
  );
}
