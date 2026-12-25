import type { Locale } from "@/i18n/config";

export interface AboutContent {
  /** Work that clients or their customers use today. Project slug and one line on where it runs. */
  inUse: { project: string; note: string }[];
  credentials: { title: string; issuer: string; year: string }[];
  stack: { area: string; items: string[] }[];
}

// Tool names stay in English in both languages; only the group names are translated.
const stackItems = {
  backend: ["C#", "ASP.NET Core", "Web API", "MVC", "Entity Framework Core", "LINQ", "SignalR", "JWT authentication", "Clean Architecture", "Modular Monolith", "FluentValidation", "Hangfire"],
  frontend: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap", "React Hook Form", "Zod", "Zustand"],
  desktop: [".NET MAUI", "Blazor Hybrid", "WPF"],
  data: ["SQL Server", "SQLite", "Stored procedures", "Query optimization"],
  deployment: ["Windows VPS", "IIS", "Linux (Ubuntu)", "Nginx", "Cloudflare", "GitHub Actions (CI/CD)", "SSL setup"],
  security: ["JWT and refresh token rotation", "Google OAuth 2.0", "TOTP two-factor authentication", "Argon2id and PBKDF2 password hashing", "CSRF protection", "Rate limiting", "Content Security Policy", "OWASP Top 10"],
  tools: ["Git and GitHub", "Visual Studio", "Postman", "Swagger", "SSMS", "Figma", "Brevo", "QuestPDF", "Google Search Console"],
};

const en: AboutContent = {
  inUse: [
    { project: "jewelry-system", note: "Runs the daily work of a client's four branches: sales, stock in grams and supplier accounts." },
    { project: "kmz-hub", note: "My own product, in daily use at two PlayStation centers." },
    { project: "scoreever", note: "An exam platform for EST and Digital SAT students, live and built for a client." },
    { project: "physiotherapy", note: "The live website of a physiotherapy and clinical nutrition clinic in Dokki." },
    { project: "tahwega-cafe", note: "A live café website with the menu, the place and how to get there." },
  ],
  credentials: [
    { title: "Full Stack .NET Web Developer", issuer: "Digital Egypt Pioneers Initiative (DEPI)", year: "2025" },
    { title: "Top Student, Certificate of Appreciation", issuer: "DEPI, Ministry of Communications and Information Technology", year: "2025" },
    { title: "React Bootcamp, Best Project", issuer: "IEEE Alexandria Student Branch", year: "2026" },
    { title: "AI Advanced: Empower Yourself", issuer: "Microsoft and MCIT, Fast Lane", year: "2026" },
    { title: "Build with AI: Masr Edition", issuer: "Google for Developers and ITI", year: "2026" },
  ],
  stack: [
    { area: "Back end", items: stackItems.backend },
    { area: "Front end", items: stackItems.frontend },
    { area: "Desktop", items: stackItems.desktop },
    { area: "Data", items: stackItems.data },
    { area: "Deployment", items: stackItems.deployment },
    { area: "Security", items: stackItems.security },
    { area: "Tools", items: stackItems.tools },
  ],
};

const ar: AboutContent = {
  inUse: [
    { project: "jewelry-system", note: "يدير العمل اليومي في أربعة فروع لعميل واحد: المبيعات، والمخزون بالجرام، وحسابات الموردين." },
    { project: "kmz-hub", note: "منتج خاص بي، يُستخدم يومياً في صالتين للبلايستيشن." },
    { project: "scoreever", note: "منصة امتحانات لطلاب EST و Digital SAT، بنيتها لعميل وتعمل فعلياً." },
    { project: "physiotherapy", note: "الموقع الفعلي لعيادة علاج طبيعي وتغذية علاجية في الدقي." },
    { project: "tahwega-cafe", note: "موقع فعلي لكافيه، يعرض المنيو والمكان وطريقة الوصول." },
  ],
  credentials: [
    { title: "Full Stack .NET Web Developer", issuer: "مبادرة رواد مصر الرقمية (DEPI)", year: "2025" },
    { title: "الطالب المتميّز، شهادة تقدير", issuer: "DEPI، وزارة الاتصالات وتكنولوجيا المعلومات", year: "2025" },
    { title: "React Bootcamp، أفضل مشروع", issuer: "IEEE، فرع طلاب الإسكندرية", year: "2026" },
    { title: "AI Advanced: Empower Yourself", issuer: "مايكروسوفت ووزارة الاتصالات، Fast Lane", year: "2026" },
    { title: "Build with AI: Masr Edition", issuer: "Google for Developers ومعهد تكنولوجيا المعلومات (ITI)", year: "2026" },
  ],
  stack: [
    { area: "الخادم", items: stackItems.backend },
    { area: "الواجهات", items: stackItems.frontend },
    { area: "الديسكتوب", items: stackItems.desktop },
    { area: "قواعد البيانات", items: stackItems.data },
    { area: "التشغيل", items: stackItems.deployment },
    { area: "الحماية", items: stackItems.security },
    { area: "الأدوات", items: stackItems.tools },
  ],
};

const content: Record<Locale, AboutContent> = { en, ar };

export function getAbout(locale: Locale): AboutContent {
  return content[locale];
}
