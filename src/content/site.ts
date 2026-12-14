/**
 * Single source of truth for company identity and contact details.
 * Everything here is taken from Ubaytech's own documents (logo, quotations).
 * Leave optional values empty rather than inventing them: empty values are
 * hidden on the site.
 */

export const site = {
  name: "Ubaytech Solution",
  shortName: "Ubaytech",
  tagline: "Software Development & ERP Services",
  description:
    "Ubaytech Solution is a software engineering company in Dhaka, Bangladesh. We build custom business software, web and mobile applications, ERP systems and the integrations that connect them.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ubaytech.com").replace(/\/$/, ""),
  locale: "en",
  phone: {
    display: "+880 1706-117878",
    href: "tel:+8801706117878",
  },
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  address: {
    street: "Building 14, Dhanmondi 10",
    city: "Dhaka",
    country: "Bangladesh",
    countryCode: "BD",
  },
  /** Add real profile URLs here; the footer only renders the ones that exist. */
  social: [] as { label: string; href: string }[],
} as const;

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
