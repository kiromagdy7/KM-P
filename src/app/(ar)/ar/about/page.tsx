import { aboutMetadata, AboutView } from "@/views/about";

// Arabic version. The page itself lives in src/views/about.tsx and is shared by both languages.
export const metadata = aboutMetadata("ar");

export default function Page() {
  return <AboutView locale="ar" />;
}
