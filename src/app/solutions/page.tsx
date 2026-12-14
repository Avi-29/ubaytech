import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CtaSection, PageHero } from "@/components/sections/Shared";
import { ButtonLink } from "@/components/ui/Button";
import { IllustrativeNote } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/visuals";
import { solutions } from "@/content/company";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Solutions: HRMS & Payroll, Production, Fleet, Field Apps",
  description:
    "Ready-to-deploy business systems: factory HRMS with biometric attendance and shift payroll, production and inventory control, fleet management, field workforce app and approval workflows.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Proven systems you can deploy, then make your own."
        lead="Each solution is built from a system we already run in production. You start from working software instead of a blank page, and we adapt it to your rules, units and workflows."
      >
        <ButtonLink href="/contact">Request a demo</ButtonLink>
      </PageHero>

      <section className="container-x py-8 md:py-12">
        {solutions.map((s, i) => {
          const project = getProject(s.caseStudy);
          return (
            <Reveal
              as="article"
              key={s.slug}
              className="grid scroll-mt-24 gap-10 [&>*]:min-w-0 border-b border-line py-14 last:border-b-0 md:py-20 lg:grid-cols-12 lg:gap-16"
            >
              <div id={s.slug} className={cn("scroll-mt-28 lg:col-span-5", i % 2 === 1 && "lg:order-2 lg:col-start-8")}>
                <p className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-h2 font-semibold">{s.name}</h2>
                <p className="mt-5 text-lead text-muted">{s.summary}</p>
                <p className="mt-6 text-[0.92rem]">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Built for · </span>
                  {s.forWho}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {s.includes.map((x) => (
                    <li key={x} className="flex items-start gap-2.5">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <ButtonLink href={`/contact?solution=${s.slug}`} variant="dark">
                    Ask about this solution
                  </ButtonLink>
                  {project && (
                    <Link href={`/work/${project.slug}`} className="group inline-flex items-center gap-2 font-medium">
                      <span className="link-u">Case study</span>
                      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
              {project && (
                <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-1 lg:col-start-1")}>
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[linear-gradient(140deg,#efeeea,#f7f6f3)] p-5 sm:p-10">
                    <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
                    <ProjectVisual kind={project.preview} className="relative" />
                  </div>
                  <IllustrativeNote className="mt-3" />
                </div>
              )}
            </Reveal>
          );
        })}
      </section>

      <CtaSection
        title={
          <>
            Need something none of these cover?{" "}
            <span className="text-white/45">We build custom systems too.</span>
          </>
        }
        primary={{ label: "Discuss your requirements", href: "/contact" }}
      />
    </>
  );
}
