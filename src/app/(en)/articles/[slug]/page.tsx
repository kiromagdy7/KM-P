import { articleSlugs } from "@/content/articles";
import { articleMetadata, ArticleView } from "@/views/articles";

// English version. The page itself lives in src/views/articles.tsx and is shared by both languages.
const locale = "en";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs listed in src/content exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return articleSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return articleMetadata(locale, slug);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <ArticleView locale={locale} slug={slug} />;
}
