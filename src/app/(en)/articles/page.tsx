import { articlesMetadata, ArticlesView } from "@/views/articles";

// English version. The page itself lives in src/views/articles.tsx and is shared by both languages.
export const metadata = articlesMetadata("en");

export default function Page() {
  return <ArticlesView locale="en" />;
}
