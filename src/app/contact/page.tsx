import { MapPin, Phone, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Section";
import { site } from "@/content/site";
import { pageMetadata, JsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: Start a Project",
  description:
    "Tell us about your ERP, software, mobile or integration project. An engineer from Ubaytech Solution in Dhaka will reply with questions and a suggested approach.",
  path: "/contact",
});

const steps = [
  { n: "01", t: "We read your requirements", d: "An engineer reviews what you sent and replies, usually within one business day." },
  { n: "02", t: "Discovery call", d: "A focused conversation about your processes, systems, constraints and timeline." },
  { n: "03", t: "Written scope & quotation", d: "A clear scope, deliverables, timeline and commercial offer you can evaluate." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${site.url}/contact`,
          name: `Contact ${site.name}`,
        }}
      />
      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-grid-light absolute inset-0 h-[32rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="container-x relative grid gap-12 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">Contact</Eyebrow>
            <h1 className="text-h1 font-semibold">Let&apos;s engineer the solution.</h1>
            <p className="mt-6 text-lead text-muted">
              Describe the problem, not just the software you think you need. We reply with questions, a suggested
              approach and the next step.
            </p>

            <ol className="mt-12 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="font-mono text-xs text-brand">{s.n}</span>
                  <div>
                    <p className="font-semibold tracking-tight">{s.t}</p>
                    <p className="mt-1 text-[0.95rem] text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="mt-12 space-y-4 border-t border-line pt-8">
              <li className="flex items-start gap-3">
                <Phone aria-hidden className="mt-0.5 size-5 text-brand" />
                <span>
                  <span className="block text-[0.8rem] text-subtle">Phone</span>
                  <a href={site.phone.href} className="link-u text-lg font-medium">
                    {site.phone.display}
                  </a>
                </span>
              </li>
              {site.email && (
                <li className="flex items-start gap-3">
                  <Mail aria-hidden className="mt-0.5 size-5 text-brand" />
                  <span>
                    <span className="block text-[0.8rem] text-subtle">Email</span>
                    <a href={`mailto:${site.email}`} className="link-u text-lg font-medium">
                      {site.email}
                    </a>
                  </span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-0.5 size-5 text-brand" />
                <span>
                  <span className="block text-[0.8rem] text-subtle">Office</span>
                  <address className="not-italic">
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.country}
                  </address>
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
            <noscript>
              <p className="mt-4 rounded-xl border border-line bg-surface p-4 text-[0.95rem]">
                The form needs JavaScript. You can call us on {site.phone.display}.
              </p>
            </noscript>
          </div>
        </div>
      </section>
    </>
  );
}
