import {
  Cable,
  Eye,
  FileText,
  GitBranch,
  Hammer,
  KeyRound,
  Layers,
  LifeBuoy,
  MapPin,
  Server,
  ServerCog,
} from "lucide-react";
import {
  CtaSection,
  PageHero,
  ProcessTimeline,
  TechEcosystem,
} from "@/components/sections/Shared";
import { ProofBento } from "@/components/sections/HomeTop";
import { Eyebrow, SectionHeader } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Ubaytech Solution",
  description:
    "Ubaytech Solution is a software engineering company in Dhaka, Bangladesh. Learn how we work, what we believe and the technology we build with.",
  path: "/about",
});

const principles = [
  {
    icon: Eye,
    title: "Understand the operation first",
    body: "We spend time on the factory floor, in the accounts office and with the people who will use the system before deciding what to build.",
  },
  {
    icon: GitBranch,
    title: "Engineer for the exceptions",
    body: "Night shifts that cross midnight, back-dated day-off swaps, approvals when a manager is away. Real systems are defined by their edge cases.",
  },
  {
    icon: KeyRound,
    title: "You own what we build",
    body: "Our turnkey projects hand over full source code and ownership. No black boxes, and no lock-in where it can be avoided.",
  },
  {
    icon: LifeBuoy,
    title: "Stay accountable after go-live",
    body: "We support, fix and extend what we ship. A system is finished when people rely on it, not when it compiles.",
  },
];

const engagement = [
  {
    icon: FileText,
    k: "Written scope & quotation",
    v: "Every project starts with a written scope, deliverables and a fixed commercial offer.",
  },
  {
    icon: Layers,
    k: "Delivery in modules",
    v: "Systems go live module by module, so teams adopt them gradually and value arrives early.",
  },
  {
    icon: KeyRound,
    k: "Source code & ownership",
    v: "On turnkey projects, full source code and ownership of the custom software are handed over.",
  },
  {
    icon: LifeBuoy,
    k: "Post-go-live support",
    v: "A defined support and customisation period after go-live, with an on-site engineer option.",
  },
  {
    icon: Server,
    k: "Cloud or on-premise",
    v: "We install on a cloud server or on the customer's own server, whichever fits.",
  },
];

const studio = [
  {
    icon: Hammer,
    k: "Build",
    v: "Custom software, web and mobile apps, ERP and business systems",
  },
  {
    icon: Cable,
    k: "Connect",
    v: "APIs, devices, payment gateways and the tools you already use",
  },
  {
    icon: ServerCog,
    k: "Run",
    v: "Cloud or on-premise deployment, monitoring and long-term support",
  },
];

function StudioCard() {
  return (
    <AnimateOnView className="relative overflow-hidden rounded-3xl bg-night p-7 text-white shadow-2xl shadow-black/20 md:p-9">
      <div
        aria-hidden
        className="bg-grid-dark absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_top_right,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand/30 blur-3xl"
      />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/75">
            <MapPin aria-hidden className="h-3.5 w-3.5 text-brand" />
            {site.address.city}, {site.address.country}
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-white/50">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            In production
          </span>
        </div>
        <p className="mt-8 text-2xl font-semibold leading-snug tracking-tight md:text-[1.7rem]">
          One team for the whole system, from the first workshop to years of
          support.
        </p>
        <ul className="mt-8 space-y-3">
          {studio.map((s, i) => (
            <li
              key={s.k}
              className="a-rise flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              style={{ "--d": `${150 + i * 120}ms` } as React.CSSProperties}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand">
                <s.icon aria-hidden className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{s.k}</span>
                <span className="mt-0.5 block text-sm text-white/60">
                  {s.v}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </AnimateOnView>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A software engineering company for businesses with real operational complexity."
        lead={`${site.name} builds software from ${site.address.city}, ${site.address.country}. We design, build and run the systems at the centre of a business: ERP, payroll, production, mobile apps and integrations.`}
        aside={<StudioCard />}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact">Start a project</ButtonLink>
          <ButtonLink href="/work" variant="outline">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-x pt-20 md:pt-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-5">Who we are</Eyebrow>
            <h2 className="text-h2 font-semibold">
              Engineers who own{" "}
              <span className="text-muted">the whole system.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lead text-ink-2 lg:col-span-7">
            <p>
              We are a team of software engineers working across web, mobile,
              backend and business systems, plus the infrastructure that keeps
              them running. We are not tied to one framework. We work directly
              with management, HR, accounts and operations, because the hardest
              part of business software is understanding the business.
            </p>
            <p className="text-muted">
              Our largest system today runs a multi-unit glassware manufacturer:
              24 custom modules covering biometric attendance, shift payroll,
              production, inventory, purchasing, fleet and a mobile app. We
              built it, and we continue to develop it.
            </p>
          </div>
        </div>
      </section>

      <div className="pb-20 md:pb-28 [&>section]:pt-12 md:[&>section]:pt-16">
        <ProofBento />
      </div>

      <section className="border-t border-line bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            align="split"
            eyebrow="Principles"
            title="What we hold ourselves to."
            lead="Four rules that shape every scope, every pull request and every support call."
            className="mb-12"
          />
          <AnimateOnView>
            <ol className="grid gap-4 md:grid-cols-2 [&>*]:min-w-0">
              {principles.map((p, i) => (
                <li
                  key={p.title}
                  className="a-rise group relative overflow-hidden rounded-3xl border border-line bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-xl hover:shadow-black/5 md:p-9"
                  style={{ "--d": `${i * 100}ms` } as React.CSSProperties}
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-brand/0 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <p.icon
                    aria-hidden
                    className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 text-ink/[0.04] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-white transition-colors group-hover:bg-brand">
                      <p.icon aria-hidden className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="relative mt-6 text-xl font-semibold tracking-tight">
                    {p.title}
                  </h3>
                  <p className="relative mt-2 max-w-md text-muted">{p.body}</p>
                </li>
              ))}
            </ol>
          </AnimateOnView>
        </div>
      </section>

      <section
        id="how-we-work"
        className="container-x scroll-mt-20 py-20 md:py-28"
      >
        <SectionHeader
          align="split"
          eyebrow="How we work"
          title="A clear engagement model."
          lead="No surprises: you know what is being built, what it costs, what you will own and who supports it."
          className="mb-12"
        />
        <AnimateOnView>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 [&>*]:min-w-0">
            {engagement.map((e, i) => (
              <li
                key={e.k}
                className="a-rise group flex flex-col rounded-3xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5"
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <e.icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-semibold tracking-tight">{e.k}</h3>
                <p className="mt-2 text-sm text-muted">{e.v}</p>
              </li>
            ))}
          </ul>
        </AnimateOnView>

        <div className="mt-24">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow className="mb-5 justify-center">Delivery process</Eyebrow>
            <h2 className="text-h2 font-semibold">
              From first workshop to long-term support.
            </h2>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      <section
        id="technology"
        className="scroll-mt-16 bg-night py-20 text-white md:py-28"
      >
        <div className="container-x">
          <SectionHeader
            dark
            align="split"
            eyebrow="Technology"
            title="The right stack for each problem."
            lead="Production-proven tools are marked. We only add a technology to a project when it earns its place."
            className="mb-14"
          />
          <TechEcosystem />
          <div className="mt-12">
            <ButtonLink href="/services" variant="outline-dark">
              Explore our services
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
