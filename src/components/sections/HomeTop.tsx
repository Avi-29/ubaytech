/**
 * Homepage top sections: hero, proof bento and engineering credibility.
 * Server components; animation is CSS driven through AnimateOnView/CountUp.
 */
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Check,
  Cloud,
  GitCommitHorizontal,
  Globe,
  Plug,
  Smartphone,
  Truck,
  Workflow,
} from "lucide-react";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Section";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { HeroSystem } from "@/components/visuals/HeroSystem";
import { productionModules } from "@/content/company";
import { cn } from "@/lib/cn";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const stackMarquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Python",
  "Django",
  "FastAPI",
  "Node.js",
  "Flutter",
  "PostgreSQL",
  "Docker",
  "Nginx",
  "Linux",
  "Firebase",
  "Odoo",
  "REST & JWT",
  "Tailwind CSS",
];

/* ====================================================================== */
/* 1. HERO                                                                 */
/* ====================================================================== */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      {/* backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid-light absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black_35%,transparent_80%)]" />
        <div className="absolute -right-40 top-10 size-[42rem] rounded-full bg-brand/[0.13] blur-[130px]" />
        <div className="absolute -left-40 top-64 size-[30rem] rounded-full bg-[#ff8a3d]/[0.08] blur-[120px]" />
      </div>

      <div className="container-x relative grid gap-16 pb-16 pt-10 md:pt-14 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-20 lg:pt-16 xl:pb-28 xl:pt-20">
        <div className="lg:col-span-6">
          <Link
            href="/work/factory-hrms-payroll"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 py-1 pl-1 pr-3 text-[0.82rem] shadow-[0_6px_20px_-12px_rgb(11_11_12/0.3)] backdrop-blur transition-colors hover:border-ink/25"
          >
            <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-white">
              Case study
            </span>
            <span className="text-ink-2">Factory HRMS &amp; payroll, live in production</span>
            <ArrowRight aria-hidden className="size-3.5 text-subtle transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="mt-8 text-display font-semibold">
            We engineer the systems that{" "}
            <span className="bg-gradient-to-r from-brand via-[#ef3b2d] to-[#ff7a45] bg-clip-text text-transparent">
              run the business.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lead text-muted">
            Custom software, web and mobile apps, ERP systems and the integrations between them, built around how your
            business really works. We take each one from the first requirement to production.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/contact" className="shadow-[0_12px_30px_-12px_rgb(225_35_43/0.7)]">
              Start a project
            </ButtonLink>
            <ButtonLink href="/work" variant="outline" className="bg-surface/70 backdrop-blur">
              See our work
            </ButtonLink>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[0.88rem] text-muted">
            {["Full source code handover", "Cloud or on-premise", "Post-launch support"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4 text-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <AnimateOnView className="relative lg:col-span-6 lg:pl-4">
          <HeroSystem />

          {/* floating status cards (decorative, sample data) */}
          <div
            aria-hidden
            className="a-float absolute -top-9 left-12 hidden rounded-2xl border border-line bg-surface/90 p-3.5 shadow-[0_24px_50px_-24px_rgb(11_11_12/0.45)] backdrop-blur-md xl:block"
          >
            <div className="a-rise flex items-center gap-3" style={d(500)}>
              <span className="flex size-9 items-center justify-center rounded-xl bg-ok/10 text-ok">
                <Check className="size-4" />
              </span>
              <span>
                <span className="block text-[0.8rem] font-semibold">Payroll run locked</span>
                <span className="block font-mono text-[0.66rem] text-subtle">monthly · 426 employees</span>
              </span>
            </div>
          </div>
          <div
            aria-hidden
            className="absolute -bottom-[4.75rem] right-6 hidden rounded-2xl border border-night-line bg-night/95 p-3.5 text-white shadow-[0_24px_50px_-20px_rgb(11_11_12/0.6)] backdrop-blur-md xl:block"
          >
            <div className="a-rise" style={d(800)}>
              <p className="font-mono text-[0.62rem] uppercase tracking-wider text-night-muted">POST /api/attendance</p>
              <p className="mt-1.5 flex items-center gap-2 font-mono text-[0.78rem]">
                <span className="rounded bg-ok/20 px-1.5 py-0.5 text-[0.68rem] text-ok">200 OK</span>
                <span className="text-white/80">JWT verified</span>
                <span className="text-white/40">38 ms</span>
              </p>
            </div>
          </div>
        </AnimateOnView>
      </div>

      {/* stack marquee */}
      <div className="relative border-y border-line bg-surface/60 backdrop-blur">
        <div className="container-x flex items-center gap-6 py-5">
          <p className="hidden shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle md:block">
            Engineering with
          </p>
          <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="marquee-track flex w-max gap-10" aria-label="Technologies we work with">
              {[...stackMarquee, ...stackMarquee].map((t, i) => (
                <li
                  key={`${t}-${i}`}
                  aria-hidden={i >= stackMarquee.length}
                  className="flex items-center gap-2.5 whitespace-nowrap text-[0.98rem] font-medium tracking-tight text-ink/55"
                >
                  <span className="size-1.5 rounded-full bg-brand/70" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ====================================================================== */
/* 2. PROOF BENTO                                                          */
/* ====================================================================== */
const commitBars = Array.from({ length: 36 }, (_, i) =>
  Math.round(22 + 60 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) + (i % 5) * 4),
);

function StatHead({ value, label, dark }: { value: string; label: string; dark?: boolean }) {
  return (
    <div>
      <p className={cn("text-[3.2rem] font-semibold leading-none tracking-[-0.05em] tabular-nums md:text-[4rem]", dark && "text-white")}>
        <CountUp value={value} />
      </p>
      <p className={cn("mt-3 max-w-xs text-[0.95rem] leading-snug", dark ? "text-night-muted" : "text-muted")}>{label}</p>
    </div>
  );
}

export function ProofBento() {
  return (
    <section className="container-x pt-16 md:pt-20" aria-label="Proof in numbers">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Modules */}
        <AnimateOnView className="group relative overflow-hidden rounded-3xl bg-night p-7 text-white md:p-9 lg:col-span-5">
          <div aria-hidden className="absolute -right-20 -top-20 size-72 rounded-full bg-brand/30 blur-[90px] transition-opacity duration-500 group-hover:opacity-80" />
          <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
          <div className="relative flex h-full flex-col justify-between gap-10">
            <StatHead dark value="24" label="custom modules in our largest production system" />
            <div aria-hidden className="grid grid-cols-8 gap-1.5">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className={cn("a-pop aspect-square rounded-md", i % 5 === 0 ? "bg-brand" : i % 3 === 0 ? "bg-white/30" : "bg-white/10")}
                  style={d(200 + i * 35)}
                />
              ))}
            </div>
          </div>
        </AnimateOnView>

        {/* Commits */}
        <AnimateOnView className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:p-9 lg:col-span-7">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <StatHead value="416" label="commits shipped to that codebase, still in active development (Dec 2026)" />
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-ok/10 px-3 py-1 font-mono text-[0.7rem] text-ok">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-ok" aria-hidden />
              actively maintained
            </span>
          </div>
          <div aria-hidden className="mt-8 flex h-28 items-end gap-[3px] sm:gap-[5px]">
            {commitBars.map((h, i) => (
              <span
                key={i}
                className={cn("a-grow-y flex-1 rounded-t-[3px]", i > commitBars.length - 6 ? "bg-brand" : "bg-ink/80")}
                style={{ height: `${h}%`, ...d(i * 22) }}
              />
            ))}
          </div>
          <div aria-hidden className="mt-2 flex justify-between font-mono text-[0.62rem] text-subtle">
            <span>commit activity</span>
            <span>now</span>
          </div>
        </AnimateOnView>

        {/* Code composition (figures from the HRMS & payroll suite) */}
        <AnimateOnView className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:p-9 lg:col-span-7">
          <StatHead value="≈15k" label="lines of Python in the HRMS & payroll suite, with ≈7.4k lines of XML and ≈2.2k of JavaScript" />
          <div aria-hidden className="mt-8 flex h-3 overflow-hidden rounded-full bg-ink/5">
            <span className="a-grow h-full bg-ink" style={{ width: "61%", ...d(200) }} />
            <span className="a-grow h-full bg-brand" style={{ width: "30%", ...d(500) }} />
            <span className="a-grow h-full bg-[#ff9a6b]" style={{ width: "9%", ...d(750) }} />
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.72rem] text-muted">
            <li className="flex items-center gap-2"><span className="size-2 rounded-sm bg-ink" aria-hidden />Python 61%</li>
            <li className="flex items-center gap-2"><span className="size-2 rounded-sm bg-brand" aria-hidden />XML views & reports 30%</li>
            <li className="flex items-center gap-2"><span className="size-2 rounded-sm bg-[#ff9a6b]" aria-hidden />JavaScript 9%</li>
          </ul>
        </AnimateOnView>

        {/* Fleet */}
        <AnimateOnView className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-[#b5141c] p-7 text-white md:p-9 lg:col-span-5">
          <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-40" />
          <div className="relative flex h-full flex-col justify-between gap-8">
            <div>
              <p className="text-[3.2rem] font-semibold leading-none tracking-[-0.05em] tabular-nums md:text-[4rem]">
                <CountUp value="100+" />
              </p>
              <p className="mt-3 max-w-xs text-[0.95rem] leading-snug text-white/80">vehicles managed by our fleet module, with date and odometer reminders</p>
            </div>
            <div aria-hidden className="grid grid-cols-6 gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="a-pop flex aspect-square items-center justify-center rounded-xl bg-white/10" style={d(150 + i * 50)}>
                  <Truck className={cn("size-4", i === 4 || i === 9 ? "text-white" : "text-white/55")} />
                </span>
              ))}
            </div>
          </div>
        </AnimateOnView>
      </div>
    </section>
  );
}

/* ====================================================================== */
/* 3. ENGINEERING CREDIBILITY                                              */
/* ====================================================================== */
const expertise = [
  { icon: Boxes, title: "ERP & operations", body: "Custom-built or open-source platforms, shaped around your processes." },
  { icon: Workflow, title: "Process automation", body: "Approval chains, payroll rules and scheduled jobs that run themselves." },
  { icon: Globe, title: "Web applications", body: "Portals, dashboards and SaaS products with typed, fast front ends." },
  { icon: Smartphone, title: "Mobile applications", body: "Flutter apps for Android and iOS, connected to your systems." },
  { icon: Plug, title: "API & integration", body: "Secured APIs, device protocols and third-party platforms." },
  { icon: Cloud, title: "Cloud & infrastructure", body: "Deployment, backups and monitoring, on cloud or on-premise." },
];

const recentCommits = [
  { date: "2026-12-05", msg: "Daily payroll: monthly summary export" },
  { date: "2026-11-29", msg: "Auto attendance: department-level permissions" },
  { date: "2026-11-22", msg: "Print ID badges by range or department" },
];

function ModuleExplorer() {
  const rows: { indent: number; text: string; folder?: boolean; count?: number }[] = [];
  productionModules.forEach((g) => {
    rows.push({ indent: 0, text: g.domain.toLowerCase().replace(/[^a-z]+/g, "_").replace(/_$/, "") + "/", folder: true, count: g.modules.length });
    g.modules.forEach((m) => rows.push({ indent: 1, text: m }));
  });

  return (
    <AnimateOnView className="overflow-hidden rounded-3xl border border-night-line bg-night text-white shadow-[0_40px_100px_-40px_rgb(11_11_12/0.6)]">
      {/* title bar */}
      <div className="flex items-center gap-4 border-b border-night-line px-5 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="flex gap-1 whitespace-nowrap font-mono text-[0.7rem]">
          <span className="rounded-md bg-white/10 px-2.5 py-1 text-white">modules/</span>
          <span className="px-2.5 py-1 text-night-muted">git log</span>
        </div>
        <span className="ml-auto hidden font-mono text-[0.66rem] text-night-muted sm:inline">main · selected modules</span>
      </div>

      <div className="grid md:grid-cols-[11rem_1fr]">
        {/* sidebar */}
        <aside aria-hidden className="hidden border-r border-night-line p-4 font-mono text-[0.7rem] md:block">
          <p className="mb-3 uppercase tracking-wider text-night-muted">Explorer</p>
          <ul className="space-y-2">
            {productionModules.map((g, i) => (
              <li key={g.domain} className={cn("flex items-center justify-between rounded-md px-2 py-1.5", i === 0 ? "bg-white/10 text-white" : "text-white/60")}>
                <span className="truncate">{g.domain.split(/[ ,&]/)[0]}</span>
                <span className="text-night-muted">{g.modules.length}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* listing */}
        <ol className="max-h-[22rem] overflow-hidden p-4 font-mono text-[0.76rem] leading-[1.75] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
          {rows.map((r, i) => {
            const line = i + 1;
            return (
              <li key={`${r.text}-${i}`} className="a-slide flex gap-4" style={d(i * 45)}>
                <span className="w-5 shrink-0 select-none text-right text-white/25">{line}</span>
                <span className={cn("truncate", r.folder ? "text-white" : "text-white/65")}>
                  {r.indent ? <span className="text-white/25">├─ </span> : <span className="text-brand">▾ </span>}
                  {r.text}
                  {r.folder && <span className="ml-2 text-night-muted"># {r.count} modules</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* git log */}
      <div className="border-t border-night-line bg-night-2 px-5 py-4">
        <ul className="space-y-2 font-mono text-[0.72rem]">
          {recentCommits.map((c, i) => (
            <li key={c.msg} className="a-rise flex items-center gap-3" style={d(900 + i * 120)}>
              <GitCommitHorizontal aria-hidden className="size-4 shrink-0 text-brand" />
              <span className="shrink-0 text-night-muted">{c.date}</span>
              <span className="truncate text-white/80">{c.msg}</span>
            </li>
          ))}
        </ul>
      </div>
    </AnimateOnView>
  );
}

export function Credibility() {
  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="credibility">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-5">Engineering credibility</Eyebrow>
          <h2 id="credibility" className="text-h2 font-semibold">
            Not slides. <br className="hidden sm:block" />
            <span className="text-ink/45">Modules running in production.</span>
          </h2>
          <p className="mt-5 text-lead text-muted">
            Our largest system runs a multi-unit glassware manufacturer: biometric attendance, shift payroll, production,
            inventory, purchasing, fleet and a mobile app. It’s one codebase that we designed, wrote and still actively
            develop.
          </p>
          <div className="mt-8">
            <TextLink href="/work/glassware-erp-platform">See how the platform is built</TextLink>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ModuleExplorer />
          <p className="mt-3 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-subtle">
            Module names generalized to protect client identity
          </p>
        </div>
      </div>

      <ul className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((e, i) => {
          const Icon = e.icon;
          return (
            <Reveal
              as="li"
              key={e.title}
              delay={i * 60}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_24px_50px_-30px_rgb(11_11_12/0.35)]"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-[#ff7a45] transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="font-mono text-[0.7rem] text-subtle">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-5 text-[1.05rem] font-semibold tracking-tight">{e.title}</p>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">{e.body}</p>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
