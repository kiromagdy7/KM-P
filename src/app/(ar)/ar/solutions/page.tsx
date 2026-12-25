import { solutionsMetadata, SolutionsView } from "@/views/solutions";

// Arabic version. The page itself lives in src/views/solutions.tsx and is shared by both languages.
export const metadata = solutionsMetadata("ar");

export default function Page() {
  return <SolutionsView locale="ar" />;
}
