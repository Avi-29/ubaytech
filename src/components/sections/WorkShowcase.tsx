import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "@/components/visuals";
import { IllustrativeNote } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/** Homepage case-study showcase: one large featured card, then supporting cards. */
export function WorkShowcase({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;

  return (
    <div className="space-y-4">
      <Reveal>
        <FeaturedCard project={lead} />
      </Reveal>
      {rest.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90} className="min-w-0">
              <ShowcaseCard project={p} tone={i % 2 === 0 ? "warm" : "cool"} />
            </Reveal>
          ))}
        </div>
      )}
      <IllustrativeNote />
    </div>
  );
}

function Chips({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
      {items.map((t) => (
        <li
          key={t}
          className={cn(
            "rounded-full border px-2.5 py-1 font-mono text-[0.68rem]",
            dark ? "border-white/15 bg-white/5 text-white/75" : "border-line bg-paper text-muted",
          )}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group relative isolate overflow-hidden rounded-[2rem] bg-night text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 opacity-70" />
      <div aria-hidden className="absolute -right-32 -top-32 -z-10 size-[34rem] rounded-full bg-brand/25 blur-[130px] transition-opacity duration-700 group-hover:opacity-90" />
      <div aria-hidden className="absolute -bottom-40 left-1/3 -z-10 size-96 rounded-full bg-[#ff7a45]/10 blur-[120px]" />

      <div className="grid gap-10 p-7 md:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12 [&>*]:min-w-0">
        <div className="flex flex-col lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-wider">Featured</span>
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-night-muted">
              {project.industry} · {project.categories[0]}
            </span>
          </div>
          <h3 className="mt-6 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:z-10">
              {project.title}
            </Link>
          </h3>
          <p className="mt-4 text-night-muted">{project.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line">
            {project.facts.slice(0, 4).map((f) => (
              <div key={f.label} className="bg-night/90 p-4">
                <dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-night-muted">{f.label}</dt>
                <dd className="mt-1 text-lg font-semibold tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <Chips dark items={project.stack.slice(0, 5)} />
            <p className="mt-6 inline-flex items-center gap-2 font-medium">
              <span className="link-u">Read the case study</span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
          </div>
        </div>

        <div className="relative flex items-center lg:col-span-7 [perspective:1600px]">
          <div className="w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:[transform:rotateY(-9deg)_rotateX(4deg)] lg:group-hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.015)]">
            <ProjectVisual kind={project.preview} />
          </div>
        </div>
      </div>
    </article>
  );
}

function ShowcaseCard({ project, tone }: { project: Project; tone: "warm" | "cool" }) {
  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-surface transition-[box-shadow,border-color] duration-300 hover:border-ink/15 hover:shadow-[0_40px_80px_-50px_rgb(11_11_12/0.55)]">
      <div
        className={cn(
          "relative flex h-[23rem] items-start justify-center overflow-hidden px-6 pt-8 sm:px-8 sm:pt-10",
          tone === "warm" ? "bg-[linear-gradient(150deg,#fdecea,#f7f6f3_60%)]" : "bg-[linear-gradient(150deg,#e9e9ee,#f7f6f3_60%)]",
        )}
      >
        <div aria-hidden className="bg-grid-light absolute inset-0 opacity-70" />
        <div aria-hidden className={cn("absolute -right-16 -top-16 size-64 rounded-full blur-[80px]", tone === "warm" ? "bg-brand/20" : "bg-ink/10")} />
        <div className="relative w-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-2">
          <ProjectVisual kind={project.preview} />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-[0.68rem] uppercase tracking-wider text-subtle">
          {project.industry} · {project.categories.slice(0, 2).join(" · ")}
        </p>
        <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0 after:z-10">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.95rem] text-muted">{project.summary}</p>
        <div className="mt-6">
          <Chips items={project.stack.slice(0, 4)} />
        </div>
        <p className="mt-auto flex items-center gap-1.5 pt-7 text-[0.92rem] font-medium">
          <span className="link-u">Read case study</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </p>
      </div>
    </article>
  );
}
