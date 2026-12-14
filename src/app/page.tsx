import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/Section";
import { Credibility, HomeHero, ProofBento } from "@/components/sections/HomeTop";
import { ServiceVisual } from "@/components/visuals";
import { ServiceExplorer } from "@/components/sections/ServiceExplorer";
import { CtaSection, ProcessTimeline, TechEcosystem } from "@/components/sections/Shared";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { IndustriesBento } from "@/components/sections/IndustriesBento";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} · Custom Software, Web & Mobile App Development` },
  description:
    "Software engineering company in Dhaka. We build custom business software, web and mobile applications, ERP systems and API integrations, and run them in production.",
  alternates: { canonical: "/" },
};


export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <HomeHero />
      <ProofBento />
      <Credibility />

      {/* ---------------------------------------------------- SERVICES */}
      <section className="relative overflow-hidden bg-night py-20 text-white md:py-28" aria-labelledby="services-title">
        <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div aria-hidden className="absolute -left-40 top-0 size-[36rem] rounded-full bg-brand/10 blur-[140px]" />
        <div className="container-x relative">
          <SectionHeader
            dark
            align="split"
            eyebrow="Services"
            title={
              <span id="services-title">
                Six capabilities. <span className="text-white/45">One engineering team.</span>
              </span>
            }
            lead="Custom software, web, mobile, ERP, integration and infrastructure are built by the same people, so the parts fit together."
            className="mb-14"
          />
          <ServiceExplorer
            items={services.map(({ slug, index, title, summary, highlights }) => ({ slug, index, title, summary, highlights }))}
            visuals={services.map((s) => (
              <ServiceVisual key={s.slug} kind={s.visual} />
            ))}
          />
        </div>
      </section>

      {/* ------------------------------------------------ FEATURED WORK */}
      <section className="container-x py-20 md:py-28" aria-labelledby="work-title">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Selected work"
            title={
              <span id="work-title">
                Case studies from systems <span className="text-ink/45">in daily use.</span>
              </span>
            }
            lead="Every project here is real and in use. Clients are described by industry until they approve being named."
          />
          <ButtonLink href="/work" variant="outline" className="shrink-0 self-start md:self-auto">
            All case studies
          </ButtonLink>
        </div>
        <WorkShowcase projects={featured} />
      </section>

      {/* -------------------------------------------------- TECHNOLOGY */}
      <section className="bg-night py-20 text-white md:py-28" aria-labelledby="tech-title">
        <div className="container-x">
          <SectionHeader
            dark
            align="split"
            eyebrow="Technology"
            title={<span id="tech-title">Any stack the problem needs. Proven where it matters.</span>}
            lead="We aren’t tied to one framework. We choose the stack for each project and favour open technology your team can own."
            className="mb-14"
          />
          <TechEcosystem />
        </div>
      </section>

      {/* -------------------------------------------------- INDUSTRIES */}
      <section className="container-x py-20 md:py-28" aria-labelledby="industries-title">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Industries"
            title={
              <span id="industries-title">
                Built where operations <span className="text-ink/45">are complex.</span>
              </span>
            }
            lead="We are clear about where we have delivered and where we bring transferable capability."
          />
          <ButtonLink href="/industries" variant="outline" className="shrink-0 self-start md:self-auto">
            All industries
          </ButtonLink>
        </div>
        <IndustriesBento />
      </section>

      {/* ----------------------------------------------------- PROCESS */}
      <section className="relative overflow-hidden border-t border-line bg-surface py-20 md:py-28" aria-labelledby="process-title">
        <div aria-hidden className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div aria-hidden className="absolute left-1/2 top-1/3 size-[40rem] -translate-x-1/2 rounded-full bg-brand/[0.06] blur-[120px]" />
        <div className="container-x relative">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
              <span className="size-1.5 rounded-full bg-brand" aria-hidden /> How we deliver
            </p>
            <h2 id="process-title" className="mt-6 text-h2 font-semibold">
              From the first conversation to <span className="text-ink/45">a system in production.</span>
            </h2>
            <p className="mt-5 text-lead text-muted">Six steps, the same on every project, small or large.</p>
          </div>
          <ProcessTimeline />
          <div className="mt-14 flex flex-col gap-5 rounded-[1.75rem] bg-night p-7 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div className="flex items-start gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand">
                <KeyRound aria-hidden className="size-5" />
              </span>
              <p className="max-w-2xl text-white/85">
                Our turnkey projects include <strong className="font-semibold text-white">full source code handover</strong>,
                documentation and a post-go-live support period, so the system is yours.
              </p>
            </div>
            <ButtonLink href="/about#how-we-work" variant="outline-dark" className="shrink-0">
              How we work
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
