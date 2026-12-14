import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { solutions } from "@/content/company";

const columns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.navLabel, href: `/services/${s.slug}` })),
  },
  {
    title: "Solutions",
    links: solutions.map((s) => ({ label: s.name.replace(" Suite", ""), href: `/solutions#${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Industries", href: "/industries" },
      { label: "Technology", href: "/about#technology" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-night-muted">
            Software engineering and ERP partner in Dhaka. We build custom software, web and mobile apps, ERP systems and the
            integrations that connect them, from first requirement to production.
          </p>
          <address className="mt-8 space-y-1.5 text-[0.95rem] not-italic text-night-muted">
            <p>
              {site.address.street}, {site.address.city}, {site.address.country}
            </p>
            <p>
              <a href={site.phone.href} className="link-u text-white">
                {site.phone.display}
              </a>
            </p>
            {site.email && (
              <p>
                <a href={`mailto:${site.email}`} className="link-u text-white">
                  {site.email}
                </a>
              </p>
            )}
          </address>
          {site.social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank" className="link-u text-night-muted hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-night-muted">{col.title}</h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-u text-[0.95rem] text-white/85 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-night-line">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-night-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="link-u hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="link-u hover:text-white">
                Terms &amp; conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
