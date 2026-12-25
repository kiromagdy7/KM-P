import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ArticleLinks } from "@/components/article-links";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { Gallery, type GalleryItem } from "@/components/gallery";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { GoogleRating, ReviewCard } from "@/components/reviews";
import { SiteImage } from "@/components/site-image";
import { SiteLink as Link } from "@/components/site-link";
import { SolutionLinks } from "@/components/solution-links";
import { buttonClass, Section } from "@/components/ui";
import { getArticlesForSolution } from "@/content/articles";
import { reviewForProject } from "@/content/reviews";
import { whatsappUrl } from "@/content/site";
import { getSolution, getSolutions, type Solution } from "@/content/solutions";
import { getProject } from "@/content/work";
import { fill, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveImage, shotPath } from "@/lib/images";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, solutionJsonLd, solutionListJsonLd } from "@/lib/seo";

/** The project and screenshot a solution points to. Stops the build if either was renamed. */
function findShot(locale: Locale, projectSlug: string, file: string) {
  const project = getProject(locale, projectSlug);
  const shot = project?.shots.find((entry) => entry.file === file);
  if (!project || !shot) throw new Error(`No screenshot "${file}" in project "${projectSlug}". Check src/content/solutions.ts.`);
  return { project, shot };
}

// ---- All solutions ------------------------------------------------------

export function solutionsMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  return pageMetadata({ locale, title: t.meta.solutionsTitle, description: t.meta.solutionsDescription, path: "/solutions" });
}

function SolutionCard({ solution, locale, eager = false }: { solution: Solution; locale: Locale; eager?: boolean }) {
  const { project, shot } = findShot(locale, solution.cover.project, solution.cover.shot);
  return (
    <Link href={localePath(locale, `/solutions/${solution.slug}`)} className="group flex flex-col">
      <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-wash">
        <SiteImage
          src={shotPath(project.slug, shot.file)}
          alt={shot.alt}
          sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 46vw, 92vw"
          eager={eager}
          className={`size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] ${project.coverPosition === "left" ? "object-left-top" : "object-top"}`}
        />
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent">
        {solution.name}
      </h3>
      <p className="mt-1.5 leading-relaxed text-muted">{solution.summary}</p>
    </Link>
  );
}

export function SolutionsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const solutions = getSolutions(locale);
  const ready = solutions.filter((solution) => solution.kind === "ready");
  const custom = solutions.filter((solution) => solution.kind === "custom");

  const trail = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.solutions, path: "/solutions" },
  ];

  return (
    <>
      <JsonLd data={[solutionListJsonLd(locale, solutions), breadcrumbJsonLd(locale, trail)]} />

      <header className="container-site pt-10 pb-16 lg:pt-14 lg:pb-20">
        <Breadcrumbs locale={locale} trail={trail} />
        <h1 className="mt-8 max-w-[20ch] animate-rise text-title font-semibold">{t.solutions.title}</h1>
        <p className="mt-6 max-w-[58ch] animate-rise text-lead text-muted [animation-delay:90ms]">{t.solutions.intro}</p>
      </header>

      <Section title={t.solutions.readyTitle} lede={t.solutions.readyLede}>
        {/* Close to the top of the page, so it does not wait for scripts to appear. */}
        <ul className="grid animate-rise gap-x-8 gap-y-14 [animation-delay:160ms] sm:grid-cols-2">
          {ready.map((solution) => (
            <li key={solution.slug}>
              <SolutionCard solution={solution} locale={locale} eager />
            </li>
          ))}
        </ul>
      </Section>

      <Section title={t.solutions.customTitle} lede={t.solutions.customLede}>
        <Stagger as="ul" className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
          {custom.map((solution) => (
            <StaggerItem as="li" key={solution.slug}>
              <SolutionCard solution={solution} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand locale={locale} heading={t.services.ctaHeading} body={t.services.ctaBody} />
    </>
  );
}

// ---- One solution -------------------------------------------------------

export function solutionMetadata(locale: Locale, slug: string): Metadata {
  const solution = getSolution(locale, slug);
  if (!solution) return {};

  return pageMetadata({
    locale,
    title: solution.seoTitle,
    description: solution.seoDescription,
    path: `/solutions/${solution.slug}`,
  });
}

export function SolutionView({ locale, slug }: { locale: Locale; slug: string }) {
  const t = getDictionary(locale);
  const solution = getSolution(locale, slug);
  if (!solution) notFound();

  const trail = [
    { name: t.nav.home, path: "/" },
    { name: t.nav.solutions, path: "/solutions" },
    { name: solution.name, path: `/solutions/${solution.slug}` },
  ];

  const cover = findShot(locale, solution.cover.project, solution.cover.shot);
  const projects = solution.projects.flatMap((projectSlug) => getProject(locale, projectSlug) ?? []);
  const review = solution.review ? reviewForProject(solution.review) : undefined;
  const others = getSolutions(locale).filter((entry) => entry.slug !== solution.slug);

  const screens: GalleryItem[] = solution.screens.map((screen) => {
    const { shot } = findShot(locale, screen.project, screen.shot);
    const image = resolveImage(shotPath(screen.project, screen.shot));
    return {
      full: image.full,
      src: image.src,
      srcSet: image.srcSet,
      width: image.width,
      height: image.height,
      title: screen.caption,
      group: screen.project,
      alt: shot.alt,
    };
  });

  return (
    <>
      <JsonLd data={[solutionJsonLd(locale, solution), faqJsonLd(locale, solution.faqs), breadcrumbJsonLd(locale, trail)]} />

      <header className="container-site pt-10 lg:pt-14">
        <Breadcrumbs locale={locale} trail={trail} />
        <p className="mt-8 animate-rise text-[0.9375rem] text-muted">{t.solutions.kind[solution.kind]}</p>
        <h1 className="mt-3 max-w-[20ch] animate-rise text-title font-semibold [animation-delay:70ms]">{solution.title}</h1>
        <p className="mt-7 max-w-[62ch] animate-rise text-lead [animation-delay:150ms]">{solution.intro}</p>
        <p className="mt-5 flex max-w-[62ch] animate-rise items-start gap-2.5 leading-relaxed [animation-delay:200ms]">
          <CircleCheck className="mt-[0.3em] size-[1.125rem] shrink-0 text-accent" aria-hidden />
          <span className="font-medium">{solution.proof}</span>
        </p>
        <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:260ms]">
          <a href={whatsappUrl(solution.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
            <WhatsAppIcon className="size-4" />
            {t.actions.chatOnWhatsapp}
          </a>
          <Link href={localePath(locale, "/contact")} className={buttonClass("secondary")}>
            {t.actions.sendMessage}
          </Link>
        </div>

        <div className="mt-12 animate-rise overflow-hidden rounded-lg border border-line bg-wash [animation-delay:320ms] lg:mt-16">
          <SiteImage
            src={shotPath(cover.project.slug, cover.shot.file)}
            alt={cover.shot.alt}
            sizes="(min-width: 80rem) 72rem, 94vw"
            eager
            className="max-h-[40rem] w-full object-cover object-top"
          />
        </div>
      </header>

      <div className="mt-20 lg:mt-28">
        <Section title={t.solutions.problemsTitle} lede={t.solutions.problemsLede}>
          <Stagger as="ul" className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {solution.problems.map((problem) => (
              <StaggerItem as="li" key={problem.title} className="border-t border-line pt-5">
                <h3 className="text-xl font-semibold tracking-[-0.02em]">{problem.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{problem.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        <Section
          id="screens"
          title={t.solutions.screensTitle}
          lede={solution.screensNote}
          aside={
            <ul className="space-y-3 text-[0.9375rem]">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={localePath(locale, `/work/${project.slug}`)}
                    className="link-underline group inline-flex items-center gap-2 font-medium"
                  >
                    {fill(t.home.caseStudyLabel, { title: project.title })}
                    <ArrowRight
                      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          }
        >
          <Gallery items={screens} groups={[]} align={cover.project.coverPosition} />
        </Section>

        <Section title={t.solutions.stepsTitle}>
          <Stagger as="ol" className="grid gap-x-10 gap-y-10 sm:grid-cols-2" gap={0.12}>
            {solution.steps.map((step, index) => (
              <StaggerItem as="li" key={step.title} className="border-t border-line pt-5">
                <span className="font-mono text-sm text-muted tabular-nums">{index + 1}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Section>

        {review ? (
          <Section title={t.reviews.projectTitle} aside={<GoogleRating locale={locale} stacked />}>
            <Reveal className="max-w-[48rem]">
              <ReviewCard review={review} locale={locale} large showProject={false} />
            </Reveal>
          </Section>
        ) : null}

        <Section title={t.home.faqTitle}>
          <Reveal>
            <FaqList faqs={solution.faqs} />
          </Reveal>
        </Section>

        <Section title={t.solutions.articlesTitle}>
          <Reveal>
            <ArticleLinks locale={locale} articles={getArticlesForSolution(locale, solution.slug)} />
          </Reveal>
        </Section>
      </div>

      <CtaBand
        locale={locale}
        heading={t.solutions.ctaHeading}
        body={t.solutions.ctaBody}
        whatsappMessage={solution.whatsappMessage}
      />

      <Section
        title={t.solutions.otherTitle}
        aside={
          <Link href={localePath(locale, "/solutions")} className="link-underline text-[0.9375rem]">
            {t.solutions.all}
          </Link>
        }
      >
        <SolutionLinks locale={locale} solutions={others} />
      </Section>
    </>
  );
}
