import { aboutMetadata, AboutView } from "@/views/about";

// English version. The page itself lives in src/views/about.tsx and is shared by both languages.
export const metadata = aboutMetadata("en");

export default function Page() {
  return <AboutView locale="en" />;
}
