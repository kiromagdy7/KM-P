import { SiteImage } from "@/components/site-image";
import { SiteLink as Link } from "@/components/site-link";
import { cn } from "@/components/ui";
import type { Article, ArticleBlock } from "@/content/articles";
import { getProject } from "@/content/work";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveImage, shotPath } from "@/lib/images";

const linkPattern = /\[([^\]]+)\]\((\/[^)]*)\)/g;

/** Text with [links](/path) turned into real links in the page's language. */
function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(linkPattern)) {
    const [source, label = "", path = "/"] = match;
    parts.push(
      text.slice(end, match.index),
      <Link key={match.index} href={localePath(locale, path)} className="link-underline font-medium">
        {label}
      </Link>,
    );
    end = match.index + source.length;
  }
  return [...parts, text.slice(end)];
}

/** Amounts such as "− 450" read left to right in both languages. */
const isAmount = (cell: string) => /^[+−]?\s?[\d,.]+$/.test(cell);

function Cell({ text, locale }: { text: string; locale: Locale }) {
  if (isAmount(text)) {
    return (
      <bdi dir="ltr" className="tabular-nums">
        {text}
      </bdi>
    );
  }
  return <RichText text={text} locale={locale} />;
}

function Table({ table, locale }: { table: Extract<ArticleBlock, { table: unknown }>["table"]; locale: Locale }) {
  // Amounts line up at the far edge, like a receipt. Short values such as "57 pages" stay on one line on phones.
  const cellClass = (cell: string) =>
    cn("py-3 ps-4 align-top sm:ps-6", isAmount(cell) && "text-end", cell.length <= 14 && "whitespace-nowrap");
  return (
    <table className="w-full border-y border-line text-start">
      <caption className="sr-only">{table.caption}</caption>
      {table.head ? (
        <thead>
          <tr className="border-b border-line text-sm text-muted">
            {table.head.map((cell) => (
              <th key={cell} scope="col" className="py-3 ps-4 text-start font-normal first:ps-0 sm:ps-6">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
      ) : null}
      <tbody>
        {table.rows.map(([label = "", ...cells]) => (
          <tr key={label} className="border-b border-line last:border-b-0">
            <th scope="row" className="py-3 text-start align-top font-normal">
              <RichText text={label} locale={locale} />
            </th>
            {cells.map((cell) => (
              <td key={cell} className={cellClass(cell)}>
                <Cell text={cell} locale={locale} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
      {table.total ? (
        <tfoot>
          <tr className="border-t border-line-strong font-semibold">
            {table.total.map((cell, index) =>
              index === 0 ? (
                <th key={cell} scope="row" className="py-3 text-start">
                  {cell}
                </th>
              ) : (
                <td key={cell} className={cellClass(cell)}>
                  <Cell text={cell} locale={locale} />
                </td>
              ),
            )}
          </tr>
        </tfoot>
      ) : null}
    </table>
  );
}

function List({ block, locale }: { block: Extract<ArticleBlock, { list: unknown }>; locale: Locale }) {
  const Tag = block.ordered ? "ol" : "ul";
  const titled = block.list.some((item) => typeof item !== "string");

  return (
    <Tag className={titled ? "space-y-6" : "space-y-3"}>
      {block.list.map((item, index) => (
        <li key={index} className={cn("grid gap-x-3", (block.ordered || !titled) && "grid-cols-[1.25rem_minmax(0,1fr)]")}>
          {/* Markers are drawn here because list styles are reset; screen readers get the count from the list itself. */}
          {block.ordered ? (
            <span aria-hidden className="text-muted tabular-nums">
              {index + 1}
            </span>
          ) : titled ? null : (
            <span aria-hidden className="mt-[0.75em] size-1.5 rounded-full bg-accent" />
          )}
          {typeof item === "string" ? (
            <p>
              <RichText text={item} locale={locale} />
            </p>
          ) : (
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.015em]">{item.title}</h3>
              <p className="mt-1.5">
                <RichText text={item.body} locale={locale} />
              </p>
            </div>
          )}
        </li>
      ))}
    </Tag>
  );
}

function Figure({ block, locale }: { block: Extract<ArticleBlock, { shot: string }>; locale: Locale }) {
  const t = getDictionary(locale);
  const shot = getProject(locale, block.project)?.shots.find((entry) => entry.file === block.shot);
  if (!shot) throw new Error(`No screenshot "${block.shot}" in project "${block.project}". Check src/content/articles.ts.`);
  const path = shotPath(block.project, block.shot);

  return (
    <figure className="pt-2">
      {/* Screens are too detailed to read at this size on a phone, so the full image is one tap away. */}
      <a
        href={resolveImage(path).full}
        target="_blank"
        rel="noopener"
        className="block overflow-hidden rounded-lg border border-line bg-wash transition-colors duration-200 hover:border-line-strong"
      >
        <SiteImage src={path} alt={shot.alt} sizes="(min-width: 64rem) 46rem, 92vw" className="h-auto w-full" />
        <span className="sr-only">{t.articles.fullSize}</span>
      </a>
      <figcaption className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{block.caption}</figcaption>
    </figure>
  );
}

function Block({ block, locale }: { block: ArticleBlock; locale: Locale }) {
  if (typeof block === "string") {
    return (
      <p>
        <RichText text={block} locale={locale} />
      </p>
    );
  }
  if ("list" in block) return <List block={block} locale={locale} />;
  if ("table" in block) return <Table table={block.table} locale={locale} />;
  if ("formula" in block) return <p className="rounded-lg bg-wash px-5 py-4 font-medium">{block.formula}</p>;
  return <Figure block={block} locale={locale} />;
}

/** The sections of an article: heading beside the text on wide screens, above it on small ones. */
export function ArticleBody({ article, locale }: { article: Article; locale: Locale }) {
  return (
    <div className="container-site">
      {article.sections.map((section, index) => (
        <section
          key={section.heading}
          aria-labelledby={`section-${index + 1}`}
          className="grid gap-5 border-t border-line py-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16 lg:py-14"
        >
          <h2
            id={`section-${index + 1}`}
            className="text-2xl leading-snug font-semibold tracking-[-0.025em] lg:sticky lg:top-28 lg:self-start"
          >
            {section.heading}
          </h2>
          <div className="max-w-[46rem] space-y-5 text-[1.0625rem] leading-relaxed rtl:leading-[1.8]">
            {section.blocks.map((block, blockIndex) => (
              <Block key={blockIndex} block={block} locale={locale} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
