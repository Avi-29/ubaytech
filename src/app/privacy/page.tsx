import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects information submitted through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="14 December 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is operated by {site.name}, {site.address.street}, {site.address.city}, {site.address.country}.
              You can reach us on {site.phone.display}
              {site.email ? ` or at ${site.email}` : ""}.
            </p>
          ),
        },
        {
          heading: "What we collect",
          body: (
            <>
              <p>
                When you submit the contact form we receive the details you enter: name, company, email, phone (optional),
                the service you are interested in, an optional budget range and your project description.
              </p>
              <p>
                Our servers also process technical data needed to deliver the site and protect it from abuse, such as your
                IP address, which is used briefly for rate limiting. This website does not use advertising or tracking cookies.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <p>
              We use enquiry details only to respond to you, discuss your project and prepare a proposal. We do not sell
              your information or use it for unrelated marketing.
            </p>
          ),
        },
        {
          heading: "Service providers",
          body: (
            <p>
              Form submissions are delivered to our team by email through a transactional email provider. Hosting providers
              process data as needed to serve this website. These providers act on our instructions.
            </p>
          ),
        },
        {
          heading: "Retention",
          body: (
            <p>
              We keep enquiry correspondence for as long as needed to handle your request and any resulting business
              relationship, and then delete it.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask us to access, correct or delete the information you sent us by contacting us using the details
              above.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: <p>We may update this policy. The date at the top shows when it last changed.</p>,
        },
      ]}
    />
  );
}
