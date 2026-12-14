import { CtaSection, PageHero } from "@/components/sections/Shared";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { WorkFilter } from "@/components/sections/WorkFilter";
import { projectCategories, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work: ERP, Mobile & Integration Case Studies",
  description:
    "Engineering case studies from Ubaytech: a unified manufacturing ERP, biometric attendance and shift payroll, a Flutter field app, production tracking and fleet management.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Engineering case studies."
        lead="Each case study covers the business problem, the architecture, how we built it and the stack. All of it is real work in daily use. Clients are described by industry until they approve being named, and we publish results only when the client has confirmed them."
      />
      <section className="container-x py-16 md:py-20">
        <WorkFilter
          categories={projectCategories}
          items={projects.map((p) => ({
            key: p.slug,
            categories: p.categories,
            node: <ProjectCard project={p} headingLevel="h2" />,
          }))}
        />
      </section>
      <CtaSection
        title={
          <>
            Your project could be the next case study.{" "}
            <span className="text-white/45">Tell us what you need built.</span>
          </>
        }
      />
    </>
  );
}
