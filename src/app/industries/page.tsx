import { Check } from "lucide-react";
import { CtaSection, PageHero } from "@/components/sections/Shared";
import { SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/content/company";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Industries: Manufacturing, Logistics, Retail, Education",
  description:
    "ERP and custom software for manufacturing, logistics and fleet operators, retail and distribution, education and professional services.",
  path: "/industries",
});

export default function IndustriesPage() {
  const delivered = industries.filter((i) => i.status === "delivered");
  const capability = industries.filter((i) => i.status === "capability");

  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="We learn your operation before we write code."
        lead="Every industry has its own rules: shift patterns, stock units, approval chains, compliance dates. We are explicit about where we have already delivered and where we bring transferable engineering."
      />

      <section className="container-x py-20 md:py-28">
        <SectionHeader eyebrow="Delivered" title="Where our systems run today." className="mb-12" />
        <div className="grid gap-6 lg:grid-cols-2">
          {delivered.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 80} as="article" className="rounded-2xl bg-night p-8 text-white md:p-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[0.68rem] uppercase tracking-wider">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden /> Delivered
              </span>
              <h2 className="mt-6 text-h2 font-semibold">{ind.name}</h2>
              <p className="mt-4 text-night-muted">{ind.body}</p>
              <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {ind.systems.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-[0.95rem] text-white/90">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <TextLink href="/work">See the case studies</TextLink>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Capability"
            title="Where the same building blocks apply."
            lead="These sectors use the same modules we run in production (attendance, approvals, inventory, portals), applied to different rules."
            className="mb-12"
          />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {capability.map((ind) => (
              <li key={ind.name} className={cn("bg-surface p-6 md:p-8")}>
                <h3 className="text-xl font-semibold tracking-tight">{ind.name}</h3>
                <p className="mt-3 text-muted">{ind.body}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5 font-mono text-[0.78rem] text-ink-2">
                  {ind.systems.map((s) => (
                    <li key={s} className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-brand" aria-hidden />
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title={
          <>
            Your industry isn&apos;t listed?{" "}
            <span className="text-white/45">Good engineering transfers. Let&apos;s talk.</span>
          </>
        }
      />
    </>
  );
}
