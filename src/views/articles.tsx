import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { ArticleLinks } from "@/components/article-links";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { SiteLink as Link } from "@/components/site-link";
import { Section } from "@/components/ui";
import { getArticle, getArticles } from "@/content/articles";
import { formatDate, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { articleJsonLd, articleListJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

// ---- All articles -------------------------------------------------------

export function articlesMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.meta.articlesTitle, description: t.meta.articlesDescription, path: "/articles" });
}

export function ArticlesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const articles = getArticles(locale);

  const trail = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.articles, path: "/articles" },
  ];

  return (
    <>
      <JsonLd data={[articleListJsonLd(locale, articles), breadcrumbJsonLd(locale, trail)]} />

      <header className="container-site pt-10 pb-12 lg:pt-14 lg:pb-16">
        <Breadcrumbs locale={locale} trail={trail} />
        <h1 className="mt-8 max-w-[20ch] animate-rise text-title font-semibold">{t.articles.title}</h1>
        <p className="mt-6 max-w-[58ch] animate-rise text-lead text-muted [animation-delay:90ms]">{t.articles.intro}</p>
      </header>

      <div className="container-site animate-rise pb-20 [animation-delay:160ms] lg:pb-28">
        <ArticleLinks locale={locale} articles={articles} headingLevel="h2" />
      </div>

      <CtaBand locale={locale} heading={t.articles.askHeading} body={t.articles.askBody} />
    </>
  );
}

// ---- One article --------------------------------------------------------

export function articleMetadata(locale: Locale, slug: string): Metadata {
  const article = getArticle(locale, slug);
  if (!article) return {};

  return pageMetadata({
    locale,
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/articles/${article.slug}`,
    article: { published: article.published, updated: article.updated },
  });
}

export function ArticleView({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getDictionary(locale);
  const article = getArticle(locale, slug);
  if (!article) notFound();

  const trail = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.articles, path: "/articles" },
    { name: article.title, path: `/articles/${article.slug}` },
  ];

  const others = getArticles(locale).filter((entry) => entry.slug !== article.slug);

  return (
    <>
      <JsonLd data={[articleJsonLd(locale, article), breadcrumbJsonLd(locale, trail)]} />

      <article>
        <header className="container-site pt-10 pb-12 lg:pt-14 lg:pb-16">
          <Breadcrumbs locale={locale} trail={trail} />
          <h1 className="mt-8 max-w-[22ch] animate-rise text-title font-semibold">{article.title}</h1>
          <p className="mt-6 flex animate-rise flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-muted [animation-delay:70ms]">
            <Link href={localePath(locale, "/about")} rel="author" className="link-underline">
              {t.site.name}
            </Link>
            <time dateTime={article.published}>{formatDate(locale, article.published)}</time>
            {article.updated > article.published ? (
              <span>
                {t.articles.updated} <time dateTime={article.updated}>{formatDate(locale, article.updated)}</time>
              </span>
            ) : null}
          </p>
          <p className="mt-8 max-w-[62ch] animate-rise text-lead [animation-delay:140ms]">{article.answer}</p>
        </header>

        <ArticleBody article={article} locale={locale} />
      </article>

      <CtaBand
        locale={locale}
        heading={t.articles.askHeading}
        body={t.articles.askBody}
        whatsappMessage={article.whatsappMessage}
      />

      <Section
        title={t.articles.otherTitle}
        aside={
          <Link href={localePath(locale, "/articles")} className="link-underline text-[0.9375rem]">
            {t.articles.all}
          </Link>
        }
      >
        <ArticleLinks locale={locale} articles={others} />
      </Section>
    </>
  );
}
