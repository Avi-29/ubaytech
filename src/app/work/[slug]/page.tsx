import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Eyebrow, IllustrativeNote, Tag } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { CtaSection } from "@/components/sections/Shared";
import { ProjectVisual } from "@/components/visuals";
import { ArchitectureStack } from "@/components/visuals/Diagrams";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ title: `${project.title}: Case Study`, description: project.summary, path: `/work/${slug}` });
}

const toc = [
  { id: "context", label: "Context" },
  { id: "challenge", label: "Challenge" },
  { id: "requirements", label: "Requirements" },
  { id: "architecture", label: "Architecture" },
  { id: "implementation", label: "Implementation" },
  { id: "features", label: "Key features" },
  { id: "stack", label: "Technology" },
  { id: "outcomes", label: "Outcomes" },
];

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const relatedServices = project.services.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: project.title,
          description: project.summary,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
          mainEntityOfPage: `${site.url}/work/${project.slug}`,
        }}
      />

      {/* Header */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="container-x relative pb-14 pt-10 md:pb-20 md:pt-14">
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" />
            All case studies
          </Link>
          <Eyebrow className="mb-6 mt-10">Case study · {project.industry}</Eyebrow>
          <h1 className="max-w-5xl text-h1 font-semibold">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lead text-muted">{project.summary}</p>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {[
              { label: "Client", value: project.client },
              { label: "Industry", value: project.industry },
              { label: "Status", value: project.status },
              { label: "Services", value: relatedServices.map((s) => s.navLabel).join(", ") },
            ].map((d) => (
              <div key={d.label} className="bg-surface p-4 md:p-5">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">{d.label}</dt>
                <dd className="mt-1.5 text-[0.95rem] font-medium leading-snug">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Visual */}
      <div className="border-b border-line bg-[linear-gradient(140deg,#efeeea,#f7f6f3)]">
        <div className="container-x relative py-12 md:py-16">
          <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
          <div className="relative mx-auto max-w-4xl">
            <ProjectVisual kind={project.preview} />
            <IllustrativeNote className="mt-4 text-center" />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line text-[0.92rem]">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted hover:border-ink hover:text-ink">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="space-y-20 lg:col-span-9">
          <Block id="context" title="Context">
            <p className="text-lead text-ink-2">{project.context}</p>
          </Block>

          <Block id="challenge" title="Business challenge">
            <p className="text-lead text-ink-2">{project.challenge}</p>
          </Block>

          <Block id="requirements" title="Technical requirements">
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {project.requirements.map((r, i) => (
                <li key={r} className="flex gap-3 bg-surface p-5">
                  <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-ink-2">{r}</span>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="architecture" title="Architecture">
            <ArchitectureStack layers={project.architecture} title="System architecture" />
          </Block>

          <Block id="implementation" title="Engineering implementation">
            <ol className="space-y-8">
              {project.implementation.map((it, i) => (
                <li key={it.title} className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[4rem_1fr]">
                  <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{it.title}</h3>
                    <p className="mt-2 text-muted">{it.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="features" title="Key features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-ink-2">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-brand" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="stack" title="Technology stack">
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t}>
                  <Tag className="px-3.5 py-1.5 text-[0.8rem]">{t}</Tag>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="outcomes" title="Verified facts & outcomes">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line md:grid-cols-4">
              {project.facts.map((f) => (
                <div key={f.label} className="bg-night p-5 text-white">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-night-muted">{f.label}</dt>
                  <dd className="mt-2 text-xl font-semibold tracking-tight">{f.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.9rem] text-muted">
              Figures are taken from the delivered codebase and project documents. We will publish measured business results
              once the client has confirmed them.
            </p>
          </Block>

          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Related services</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {relatedServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-[0.9rem] hover:border-ink/40"
                  >
                    {s.title} <ArrowRight aria-hidden className="size-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium">Need something similar?</p>
              <ButtonLink href={`/contact?service=${project.services[0] ?? ""}`}>Discuss your project</ButtonLink>
            </div>
          </div>
        </article>
      </div>

      {/* Next */}
      {next && next.slug !== project.slug && (
        <Link href={`/work/${next.slug}`} className="group block border-t border-line bg-surface">
          <div className="container-x flex items-center justify-between gap-6 py-12 md:py-16">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Next case study</p>
              <p className="mt-3 text-h3 font-semibold">{next.title}</p>
            </div>
            <ArrowRight aria-hidden className="size-8 shrink-0 text-brand transition-transform group-hover:translate-x-2" />
          </div>
        </Link>
      )}

      <CtaSection />
    </>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
      <h2 id={`${id}-h`} className="mb-6 text-h3 font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}
