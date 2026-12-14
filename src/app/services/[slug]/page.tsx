import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, IllustrativeNote, SectionHeader, Tag } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaSection } from "@/components/sections/Shared";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { ServiceVisual } from "@/components/visuals";
import { ArchitectureStack, ErpModuleMap, WorkflowFlow } from "@/components/visuals/Diagrams";
import { AttendancePreview, BrowserPortal, PhoneMockup, ProductionPreview } from "@/components/visuals/UiPreviews";
import { getService, services, type Service } from "@/content/services";
import { getProject } from "@/content/projects";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.meta.title, description: service.meta.description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.relatedWork.map(getProject).filter((p) => p !== undefined);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.summary,
          serviceType: service.title,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "Worldwide",
          url: `${site.url}/services/${service.slug}`,
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <div className="container-x relative grid gap-12 pb-16 pt-10 md:pb-24 md:pt-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/services" className="link-u">
                    Services
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">
                  {service.navLabel}
                </li>
              </ol>
            </nav>
            <Eyebrow className="mb-6">
              {service.index} · {service.title}
            </Eyebrow>
            <h1 className="text-h1 font-semibold">{service.headline}</h1>
            <p className="mt-6 max-w-xl text-lead text-muted">{service.summary}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={`/contact?service=${service.slug}`}>{service.cta}</ButtonLink>
              {related[0] && (
                <ButtonLink href={`/work/${related[0].slug}`} variant="outline">
                  See related work
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="lg:col-span-6">
            <ServiceVisual kind={service.visual} />
            {["erp", "mobile", "web"].includes(service.visual) && <IllustrativeNote className="mt-3" />}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <Eyebrow className="lg:col-span-3">Overview</Eyebrow>
          <div className="lg:col-span-9">
            <p className="text-[clamp(1.35rem,1.1rem+1vw,2rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">
              {service.intro}
            </p>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="border-t border-line bg-surface py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Problems we solve" title="Where this work starts." className="mb-12" />
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {service.problems.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 60} className="bg-surface p-6 md:p-8">
                <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Service-specific showcase */}
      <ServiceShowcase service={service} />

      {/* Capabilities */}
      <section className="container-x py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeader eyebrow="Capabilities" title="What we build and how." />
              <ul className="mt-8 flex flex-wrap gap-1.5" aria-label="Technology stack">
                {service.stack.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {service.capabilityGroups.map((g) => (
              <div key={g.title} className="bg-paper p-6 md:p-8">
                <h3 className="text-lg font-semibold tracking-tight">{g.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[0.95rem] text-ink-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach + deliverables */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader dark eyebrow="Technical approach" title="How we engineer it." className="mb-10" />
            <ol className="space-y-px overflow-hidden rounded-2xl border border-night-line bg-night-line">
              {service.approach.map((a, i) => (
                <li key={a.title} className="grid gap-2 bg-night p-6 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{a.title}</h3>
                    <p className="mt-1.5 text-night-muted">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-night-line bg-night-2 p-6 md:p-8 lg:mt-[7.5rem]">
              <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-night-muted">What you receive</h2>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3 border-b border-night-line pb-3 last:border-b-0 last:pb-0">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span className="text-white/90">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="container-x py-20 md:py-28">
          <SectionHeader align="split" eyebrow="Related work" title="Where we have done this." className="mb-12" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="border-t border-line bg-surface">
        <div className="container-x py-14">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">Other services</p>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.slug} className="bg-surface">
                <Link href={`/services/${o.slug}`} className="group flex h-full items-center justify-between gap-3 p-5 hover:bg-paper">
                  <span>
                    <span className="block font-mono text-[0.68rem] text-brand">{o.index}</span>
                    <span className="mt-1 block font-medium">{o.navLabel}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-4 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection primary={{ label: service.cta, href: `/contact?service=${service.slug}` }} />
    </>
  );
}

/* ---------------------------------------------------------------------- */
/* Distinct visual showcase for each service                               */
/* ---------------------------------------------------------------------- */
function ServiceShowcase({ service }: { service: Service }) {
  switch (service.slug) {
    case "erp-systems":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="ERP showcase"
            title="One platform, connected processes."
            lead="ERP value comes from the connections: a confirmed sale reserves stock, a production step consumes it, attendance becomes payroll and payroll becomes a bank file."
            className="mb-12"
          />
          <div className="grid gap-6 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <ErpModuleMap />
            </div>
            <div className="lg:col-span-7">
              <AttendancePreview />
              <IllustrativeNote className="mt-3" />
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-7">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Purchase request workflow</p>
              <WorkflowFlow
                className="mt-5"
                steps={["Requester", "Manager approval", "Purchaser", "Purchase order", "Receipt", "Vendor bill"]}
                activeIndex={1}
              />
              <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Sales order workflow</p>
              <WorkflowFlow className="mt-5" steps={["Quotation", "First approval", "Second approval", "Delivery", "Invoice"]} activeIndex={2} />
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Platform choice</p>
              <ul className="mt-5 space-y-4">
                {[
                  { t: "Custom-built", d: "Your own system on Python, Node.js or PHP when your process is unique." },
                  { t: "Open-source ERP", d: "Extend a platform such as Odoo when it already covers most of the need." },
                  { t: "Hybrid", d: "A proven core with custom apps, portals and APIs around it." },
                ].map((o) => (
                  <li key={o.t}>
                    <p className="font-semibold tracking-tight">{o.t}</p>
                    <p className="mt-0.5 text-[0.92rem] text-muted">{o.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-6">
            <ProductionPreview />
            <IllustrativeNote className="mt-3" />
          </div>
        </section>
      );
    case "custom-software":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="Software lifecycle"
            title="Built to be changed safely for years."
            lead="Custom software is a long-lived asset. We design for the second and third year, not only the launch."
            className="mb-12"
          />
          <div className="grid gap-6 lg:grid-cols-2 [&>*]:min-w-0">
            <ArchitectureStack
              title="Example: fleet management module"
              layers={[
                { layer: "Interface", detail: "Admin dashboard, list and form views" },
                { layer: "Domain", detail: "Vehicles, drivers, fuel, spare parts, oil changes" },
                { layer: "Automation", detail: "Reminder engine by due date or odometer" },
                { layer: "Data", detail: "PostgreSQL with full change tracking" },
              ]}
            />
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">Lifecycle</p>
              <WorkflowFlow
                className="mt-5"
                steps={["Requirements", "Data model", "API design", "Build", "Test", "Deploy", "Operate", "Evolve"]}
                activeIndex={1}
              />
              <p className="mt-6 text-muted">
                Each release is reviewed with the people who use it. Changes are tracked, tested and deployed through a
                repeatable process. Our main production codebase has 416 commits behind it.
              </p>
            </div>
          </div>
        </section>
      );
    case "mobile-apps":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="Mobile + ERP"
            title="How a mobile app connects to the business."
            lead="The app is the visible part. The architecture behind it decides whether it is secure, fast and trustworthy."
            className="mb-12"
          />
          <div className="grid items-center gap-10 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-4">
              <PhoneMockup />
              <IllustrativeNote className="mt-4 text-center" />
            </div>
            <div className="lg:col-span-8">
              <ArchitectureStack
                title="Request path"
                layers={[
                  { layer: "Mobile app", detail: "Flutter · Riverpod · Dio · Hive · secure storage" },
                  { layer: "API gateway", detail: "JWT bearer validation, refresh rotation, OTP flows" },
                  { layer: "App backend", detail: "Python, Node.js or ERP controllers with business rules" },
                  { layer: "ERP / core system", detail: "Attendance, sales, purchase, products, employees" },
                  { layer: "PostgreSQL", detail: "Single source of truth" },
                  { layer: "Notifications", detail: "Firebase Cloud Messaging for workflow events" },
                ]}
              />
            </div>
          </div>
        </section>
      );
    case "web-applications":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="Portals & dashboards"
            title="The right data for each role."
            lead="Role-based portals give staff and partners exactly what they need, inside the same system and under the same access rules."
            className="mb-12"
          />
          <div className="grid gap-6 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <BrowserPortal />
              <IllustrativeNote className="mt-3" />
            </div>
            <div className="lg:col-span-5">
              <ArchitectureStack
                dark={false}
                title="Web application stack"
                layers={[
                  { layer: "Client", detail: "React / Next.js, TypeScript, accessible UI" },
                  { layer: "Rendering", detail: "Server rendering and caching" },
                  { layer: "API", detail: "REST, authentication, validation" },
                  { layer: "Data", detail: "PostgreSQL" },
                ]}
              />
            </div>
          </div>
        </section>
      );
    case "api-integration":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="In practice"
            title="Device to payroll, without a person in between."
            lead="Our biometric integration receives punches directly from ZKTeco terminals and carries them through to payroll."
            className="mb-12"
          />
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-8">
            <WorkflowFlow
              steps={["Device punch", "ADMS push", "OPERLOG processing", "Punch pairing", "Shift rules", "Attendance", "Payroll", "Bank export"]}
              activeIndex={4}
            />
          </div>
        </section>
      );
    case "cloud-devops":
      return (
        <section className="container-x py-20 md:py-28">
          <SectionHeader
            align="split"
            eyebrow="Hosting options"
            title="Cloud or on your own premises."
            lead="Some businesses need their ERP on a server in the factory, others in the cloud. We deploy and operate both."
            className="mb-12"
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {[
              {
                t: "Cloud server",
                b: "Managed Linux server with HTTPS, off-site backups and remote monitoring. Best when users work across locations.",
                pts: ["Accessible anywhere", "Off-site by default", "Scales with usage"],
              },
              {
                t: "On-premise",
                b: "Installed on the customer's own server at their facility. Best when connectivity is limited or data must stay on site.",
                pts: ["Works on local network", "Data stays on site", "Backups to remote or cloud storage"],
              },
            ].map((o) => (
              <div key={o.t} className="bg-surface p-6 md:p-8">
                <h3 className="text-xl font-semibold tracking-tight">{o.t}</h3>
                <p className="mt-2 text-muted">{o.b}</p>
                <ul className="mt-5 space-y-2">
                  {o.pts.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-[0.95rem]">
                      <Check aria-hidden className="size-4 text-brand" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );
    default:
      return null;
  }
}
