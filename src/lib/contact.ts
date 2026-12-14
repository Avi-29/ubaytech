/** Shared contact-form schema: used by the client form and validated again on the server. */

export const serviceOptions = [
  { value: "erp-systems", label: "ERP & business systems" },
  { value: "custom-software", label: "Custom software" },
  { value: "mobile-apps", label: "Mobile app" },
  { value: "web-applications", label: "Web application" },
  { value: "api-integration", label: "API & integration" },
  { value: "cloud-devops", label: "Cloud & DevOps" },
  { value: "hrms-payroll", label: "HRMS & payroll suite" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const budgetOptions = [
  { value: "", label: "Prefer not to say" },
  { value: "lt-5l", label: "Under ৳5 lakh" },
  { value: "5-15l", label: "৳5 – 15 lakh" },
  { value: "15-40l", label: "৳15 – 40 lakh" },
  { value: "gt-40l", label: "Over ৳40 lakh" },
  { value: "intl", label: "International project (USD/EUR)" },
] as const;

export type ContactInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{6,24}$/;

/** Removes control characters and trims. */
export function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
}

export function validateContact(raw: Record<string, unknown>): { data: ContactInput; errors: FieldErrors } {
  const data: ContactInput = {
    name: clean(raw.name, 100),
    company: clean(raw.company, 120),
    email: clean(raw.email, 160).toLowerCase(),
    phone: clean(raw.phone, 30),
    service: clean(raw.service, 40),
    budget: clean(raw.budget, 20),
    message: clean(raw.message, 5000),
  };
  const errors: FieldErrors = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "Please enter a valid phone number, or leave it empty.";
  if (!serviceOptions.some((o) => o.value === data.service)) errors.service = "Please choose a service.";
  if (!budgetOptions.some((o) => o.value === data.budget)) errors.budget = "Please choose a budget range.";
  if (data.message.length < 20) errors.message = "Please describe your project in at least 20 characters.";
  return { data, errors };
}
