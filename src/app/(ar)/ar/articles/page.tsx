import { articlesMetadata, ArticlesView } from "@/views/articles";

// Arabic version. The page itself lives in src/views/articles.tsx and is shared by both languages.
export const metadata = articlesMetadata("ar");

export default function Page() {
  return <ArticlesView locale="ar" />;
}
