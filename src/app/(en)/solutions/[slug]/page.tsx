import { solutionSlugs } from "@/content/solutions";
import { solutionMetadata, SolutionView } from "@/views/solutions";

// English version. The page itself lives in src/views/solutions.tsx and is shared by both languages.
const locale = "en";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs listed in src/content exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  return solutionMetadata(locale, slug);
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <SolutionView locale={locale} slug={slug} />;
}
