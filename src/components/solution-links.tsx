import { ArrowRight } from "lucide-react";
import { SiteLink as Link } from "@/components/site-link";
import type { Solution } from "@/content/solutions";
import { localePath, type Locale } from "@/i18n/config";

interface SolutionLinksProps {
  locale: Locale;
  solutions: Solution[];
  /** Adds a line under each name saying what it is */
  withTagline?: boolean;
}

/** Plain list of links to solution pages, by type of business. */
export function SolutionLinks({ locale, solutions, withTagline = false }: SolutionLinksProps) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {solutions.map((solution) => (
        <li key={solution.slug} className="border-t border-line">
          <Link
            href={localePath(locale, `/solutions/${solution.slug}`)}
            className="group flex items-center justify-between gap-6 py-4 text-lg font-medium tracking-[-0.01em] transition-colors duration-200 hover:text-accent"
          >
            <span>
              {solution.name}
              {withTagline ? (
                <span className="mt-0.5 block text-[0.9375rem] leading-relaxed font-normal tracking-normal text-muted">{solution.tagline}</span>
              ) : null}
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
