import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description: `Terms for using the ${site.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & conditions"
      updated="14 December 2026"
      sections={[
        {
          heading: "About these terms",
          body: (
            <p>
              These terms apply to your use of this website, operated by {site.name}. Engagements for software
              development, ERP implementation or support are governed by the written quotation and agreement for that
              project, not by these website terms.
            </p>
          ),
        },
        {
          heading: "Website content",
          body: (
            <>
              <p>
                Content on this site is provided for general information about our services. Interface previews marked
                &ldquo;illustrative&rdquo; are demonstrations built for this website and use sample data; they are not
                screenshots of client systems.
              </p>
              <p>
                Case studies describe real work. Client names are withheld unless the client has approved publication.
              </p>
            </>
          ),
        },
        {
          heading: "Intellectual property",
          body: (
            <p>
              The design, text and code of this website belong to {site.name}. Product names such as Odoo, Flutter or
              ZKTeco belong to their respective owners and are used only to describe technologies we work with.
            </p>
          ),
        },
        {
          heading: "No warranty",
          body: (
            <p>
              We aim to keep the website accurate and available, but provide it &ldquo;as is&rdquo; without warranties of
              any kind. We are not liable for losses arising from its use, to the extent permitted by law.
            </p>
          ),
        },
        {
          heading: "Governing law",
          body: <p>These terms are governed by the laws of Bangladesh.</p>,
        },
        {
          heading: "Contact",
          body: (
            <p>
              Questions about these terms: {site.phone.display}
              {site.email ? `, ${site.email}` : ""}.
            </p>
          ),
        },
      ]}
    />
  );
}
