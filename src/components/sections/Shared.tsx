import Link from "next/link";
import { ArrowUpRight, Code, Network, PenTool, Rocket, Search, ShieldCheck } from "lucide-react";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, IllustrativeNote, SectionHeader, Tag } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/visuals";
import { site } from "@/content/site";
import { processSteps, technologies } from "@/content/company";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Inner page hero                                                     */
/* ------------------------------------------------------------------ */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className={cn("container-x relative pb-16 pt-14 md:pb-24 md:pt-20", aside && "grid gap-12 lg:grid-cols-12 lg:items-center")}>
        <div className={cn(aside ? "lg:col-span-6" : "max-w-4xl")}>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <h1 className="text-h1 font-semibold">{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lead text-muted">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-6">{aside}</div>}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */
export function CtaSection({
  title = (
    <>
      Have a complex operation?{" "}
      <span className="text-white/45">Let&apos;s engineer the system behind it.</span>
    </>
  ),
  lead = "Tell us what slows your business down. An engineer, not a salesperson, will reply with questions, a suggested approach and the next step.",
  primary = { label: "Start a project", href: "/contact" },
}: {
  title?: React.ReactNode;
  lead?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_70%)]" />
      <div aria-hidden className="absolute -right-24 -top-24 size-[28rem] rounded-full bg-brand/20 blur-[120px]" />
      <div className="container-x relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 className="text-h1 font-semibold">{title}</h2>
          <p className="mt-6 max-w-xl text-lead text-night-muted">{lead}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-dark">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>
        <dl className="grid gap-6 border-t border-night-line pt-8 text-sm lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-night-muted">Next step</dt>
            <dd className="mt-2 text-white/85">A short call to understand the problem, then a written scope and estimate.</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-night-muted">Office</dt>
            <dd className="mt-2 text-white/85">
              {site.address.street}, {site.address.city}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Case study row: alternating editorial layout                        */
/* ------------------------------------------------------------------ */
export function ProjectRow({ project, index, headingLevel = "h3" }: { project: Project; index: number; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const flip = index % 2 === 1;
  return (
    <article className="grid gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-16 [&>*]:min-w-0">
      <div className={cn("lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
          <span className="font-mono text-xs uppercase tracking-wider text-subtle">{project.industry}</span>
        </div>
        <H className="mt-4 text-h3 font-semibold">
          <Link href={`/work/${project.slug}`} className="link-u">
            {project.title}
          </Link>
        </H>
        <p className="mt-4 text-muted">{project.summary}</p>

        <dl className="mt-8 grid gap-5 text-[0.95rem]">
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Problem</dt>
            <dd className="mt-1.5 line-clamp-3 text-ink-2">{project.challenge}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Key features</dt>
            <dd className="mt-1.5 text-ink-2">{project.features.slice(0, 4).join(" · ")}</dd>
          </div>
        </dl>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.slice(0, 6).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <Link
          href={`/work/${project.slug}`}
          className="group mt-8 inline-flex items-center gap-2 font-medium"
          aria-label={`Read case study: ${project.title}`}
        >
          <span className="link-u">Read the case study</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <div className={cn("lg:col-span-7", flip && "lg:order-1 lg:col-start-1")}>
        <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden className="group block">
          <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[linear-gradient(140deg,#efeeea,#f7f6f3)] p-5 transition-transform duration-500 group-hover:-translate-y-1 sm:p-10">
            <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
            <ProjectVisual kind={project.preview} className="relative" />
          </div>
        </Link>
        <IllustrativeNote className="mt-3" />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Process timeline                                                    */
/* ------------------------------------------------------------------ */
const processIcons = [Search, Network, PenTool, Code, ShieldCheck, Rocket];

export function ProcessTimeline({ dark }: { dark?: boolean }) {
  return (
    <AnimateOnView className="relative">
      {/* connecting track: vertical on small screens, horizontal on desktop */}
      <span aria-hidden className={cn("absolute bottom-6 left-6 top-6 w-px lg:hidden", dark ? "bg-night-line" : "bg-line")} />
      <span
        aria-hidden
        className={cn("absolute left-[8.33%] right-[8.33%] top-6 hidden h-px lg:block", dark ? "bg-night-line" : "bg-line")}
      >
        <span className="a-grow block h-full origin-left bg-gradient-to-r from-brand via-[#ff6a3d] to-brand" style={{ "--d": "250ms" } as React.CSSProperties} />
      </span>

      <ol className="relative grid gap-4 lg:grid-cols-6">
        {processSteps.map((s, i) => {
          const Icon = processIcons[i] ?? Rocket;
          return (
            <li key={s.n} className="group flex gap-5 lg:flex-col lg:gap-6">
              <span
                aria-hidden
                className={cn(
                  "a-pop relative z-10 flex size-12 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-300 lg:mx-auto",
                  i === 0
                    ? "border-brand bg-brand text-white shadow-[0_10px_30px_-10px_rgb(225_35_43/0.8)]"
                    : dark
                      ? "border-night-line bg-night-2 text-white/80 group-hover:border-brand group-hover:text-brand"
                      : "border-line bg-surface text-ink group-hover:border-brand group-hover:text-brand",
                )}
                style={{ "--d": `${150 + i * 140}ms` } as React.CSSProperties}
              >
                <Icon className="size-5" />
              </span>
              <div
                className={cn(
                  "a-rise relative flex-1 overflow-hidden rounded-2xl border p-5 transition-[transform,box-shadow,border-color] duration-300 group-hover:-translate-y-1",
                  dark
                    ? "border-night-line bg-night-2 group-hover:border-white/20"
                    : "border-line bg-surface group-hover:border-ink/15 group-hover:shadow-[0_24px_50px_-30px_rgb(11_11_12/0.35)]",
                )}
                style={{ "--d": `${250 + i * 140}ms` } as React.CSSProperties}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-[#ff7a45] transition-transform duration-500 group-hover:scale-x-100"
                />
                <p className="font-mono text-[0.7rem] text-brand">Step {s.n}</p>
                <h3 className={cn("mt-2 text-lg font-semibold tracking-tight", dark && "text-white")}>{s.title}</h3>
                <p className={cn("mt-2 text-[0.9rem] leading-relaxed", dark ? "text-night-muted" : "text-muted")}>{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </AnimateOnView>
  );
}

/* ------------------------------------------------------------------ */
/* Technology ecosystem                                                */
/* ------------------------------------------------------------------ */
export function TechEcosystem() {
  return (
    <div>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-5">
        {technologies.map((g, gi) => (
          <Reveal key={g.category} delay={gi * 60} className="bg-night p-6">
            <h3 className="text-lg font-semibold tracking-tight text-white">{g.category}</h3>
            <p className="mt-1 text-[0.85rem] text-night-muted">{g.note}</p>
            <ul className="mt-6 space-y-2.5">
              {g.items.map((t) => (
                <li key={t.name} className="flex items-center justify-between gap-3 text-[0.92rem]">
                  <span className={t.proven ? "text-white" : "text-white/65"}>{t.name}</span>
                  {t.proven && (
                    <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-label="Used in production work" title="Used in production work" />
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-[0.85rem] text-night-muted">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden /> Used in our delivered production systems
      </p>
    </div>
  );
}

/* Re-export for convenience */
export { SectionHeader };
