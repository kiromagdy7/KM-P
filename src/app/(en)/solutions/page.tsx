import { solutionsMetadata, SolutionsView } from "@/views/solutions";

// English version. The page itself lives in src/views/solutions.tsx and is shared by both languages.
export const metadata = solutionsMetadata("en");

export default function Page() {
  return <SolutionsView locale="en" />;
}
