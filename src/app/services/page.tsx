import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, CtaSection, ProcessTimeline } from "@/components/sections/Shared";
import { SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceVisual } from "@/components/visuals";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Services: Custom Software, Web, Mobile, ERP, APIs & DevOps",
  description:
    "Custom software, web applications, mobile apps, ERP systems, API integration and cloud infrastructure from one engineering team in Dhaka.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering services for businesses that run on software."
        lead="We cover the full path from ERP and custom systems to the mobile apps, integrations and servers they depend on. One team designs it and one team is accountable for it."
      >
        <ButtonLink href="/contact">Discuss your requirements</ButtonLink>
      </PageHero>

      <section className="container-x py-10 md:py-16">
        {services.map((s, i) => (
          <Reveal
            as="article"
            key={s.slug}
            className="grid gap-10 [&>*]:min-w-0 border-b border-line py-14 last:border-b-0 md:py-20 lg:grid-cols-12 lg:gap-16"
          >
            <div className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-2")}>
              <p className="font-mono text-xs text-brand">{s.index}</p>
              <h2 className="mt-3 text-h2 font-semibold">
                <Link href={`/services/${s.slug}`} className="link-u">
                  {s.title}
                </Link>
              </h2>
              <p className="mt-5 text-lead text-muted">{s.summary}</p>
              <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                {s.capabilityGroups
                  .flatMap((g) => g.items)
                  .slice(0, 8)
                  .map((c) => (
                    <li key={c} className="flex items-start gap-2 text-[0.95rem]">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                      {c}
                    </li>
                  ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="group mt-8 inline-flex min-h-11 items-center gap-2 font-medium">
                <span className="link-u">Explore {s.navLabel}</span>
                <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-1")}>
              <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-[linear-gradient(140deg,#efeeea,#f7f6f3)] p-5 sm:p-8">
                <div aria-hidden className="bg-grid-light absolute inset-0 opacity-60" />
                <ServiceVisual kind={s.visual} className="relative" />
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="border-t border-line bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Delivery" title="The same process behind every service." className="mb-16" />
          <ProcessTimeline />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
