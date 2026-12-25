import { ArrowRight } from "lucide-react";
import { SiteLink as Link } from "@/components/site-link";
import type { Article } from "@/content/articles";
import { localePath, type Locale } from "@/i18n/config";

/** List of articles, each with its title and a line on what it answers. */
export function ArticleLinks({ locale, articles, headingLevel = "h3" }: { locale: Locale; articles: Article[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-b border-line">
      {articles.map((article) => (
        <li key={article.slug} className="border-t border-line">
          <Link href={localePath(locale, `/articles/${article.slug}`)} className="group flex items-start justify-between gap-6 py-6">
            <div>
              <Heading className="text-xl font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent">
                {article.title}
              </Heading>
              <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{article.summary}</p>
            </div>
            <ArrowRight
              className="mt-2 size-4 shrink-0 text-muted transition-[translate,color] duration-300 group-hover:translate-x-1 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
