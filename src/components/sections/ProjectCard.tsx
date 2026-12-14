import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectVisual } from "@/components/visuals";

/** Compact case study card, used for related work and the portfolio grid. */
export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-shadow duration-300 hover:shadow-[0_30px_60px_-40px_rgb(11_11_12/0.4)]">
      <div className="relative h-64 overflow-hidden border-b border-line bg-[linear-gradient(140deg,#efeeea,#f7f6f3)] p-5">
        <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
        <div aria-hidden className="relative origin-top scale-[0.92] transition-transform duration-500 group-hover:scale-[0.95]">
          <ProjectVisual kind={project.preview} />
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f2f1ed] to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[0.7rem] uppercase tracking-wider text-subtle">
          {project.categories.slice(0, 2).join(" · ")}
        </p>
        <H className="mt-3 text-lg font-semibold leading-snug tracking-tight">
          <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </H>
        <p className="mt-2 line-clamp-3 text-[0.92rem] text-muted">{project.summary}</p>
        <p className="mt-auto flex items-center gap-1.5 pt-6 text-[0.9rem] font-medium">
          <span className="link-u">Read case study</span>
          <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </p>
      </div>
    </article>
  );
}
