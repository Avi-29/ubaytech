/** Verified figures from Ubaytech's production codebase and documents. */
export const proofStats = [
  { value: "24", label: "custom modules in our largest production system" },
  { value: "416", label: "commits shipped to that codebase (to Dec 2026)" },
  { value: "≈15k", label: "lines of Python in the HRMS & payroll suite" },
  { value: "100+", label: "vehicles managed in our fleet module" },
] as const;

/** Module names grouped by domain. These are real modules in production. */
export const productionModules = [
  {
    domain: "HR, attendance & payroll",
    modules: [
      "zk_adms_attendance",
      "enterprise_shift_payroll",
      "advance_hr_attendance_dashboard",
      "hr_attendance_auto_wizard",
      "hr_employee_master_dashboard",
    ],
  },
  {
    domain: "Operations",
    modules: [
      "production_tracker",
      "base_product_inventory",
      "inventory_dashboard_pro",
      "product_multi_uom_tracking",
      "internal_purchase_request",
      "sale_two_step_approval",
      "vehicle_management",
    ],
  },
  {
    domain: "Platform & governance",
    modules: ["field_changelog", "role_based_portal", "web_responsive", "debranding", "auto_database_backup", "idle_user_logout"],
  },
  {
    domain: "Mobile & API",
    modules: ["mobile_api", "jwt_auth", "location_tracker"],
  },
] as const;

export type TechGroup = { category: string; note: string; items: { name: string; proven?: boolean }[] };

/**
 * `proven: true` marks technology used in Ubaytech's delivered production work.
 * Review this list and remove anything the team does not actively support.
 */
export const technologies: TechGroup[] = [
  {
    category: "Frontend",
    note: "Web apps, portals and dashboards",
    items: [
      { name: "TypeScript", proven: true },
      { name: "React", proven: true },
      { name: "Next.js", proven: true },
      { name: "Tailwind CSS", proven: true },
      { name: "Vue" },
      { name: "Angular" },
    ],
  },
  {
    category: "Backend",
    note: "Services, APIs and business logic",
    items: [
      { name: "Python", proven: true },
      { name: "REST APIs & JWT", proven: true },
      { name: "Django" },
      { name: "FastAPI" },
      { name: "Node.js / NestJS" },
      { name: "PHP / Laravel" },
    ],
  },
  {
    category: "Mobile",
    note: "Cross-platform apps tied to business systems",
    items: [
      { name: "Flutter", proven: true },
      { name: "Dart", proven: true },
      { name: "Firebase Messaging", proven: true },
      { name: "React Native" },
      { name: "Android" },
      { name: "iOS" },
    ],
  },
  {
    category: "Infrastructure",
    note: "Deployment, backups and operations",
    items: [
      { name: "Linux", proven: true },
      { name: "Automated backups", proven: true },
      { name: "Docker" },
      { name: "Nginx" },
      { name: "CI/CD" },
      { name: "Cloud & on-premise" },
    ],
  },
  {
    category: "Data & ERP",
    note: "Databases and business platforms",
    items: [
      { name: "PostgreSQL", proven: true },
      { name: "Business automation", proven: true },
      { name: "Odoo", proven: true },
      { name: "MySQL" },
      { name: "Reporting & exports", proven: true },
    ],
  },
];

export type Industry = {
  name: string;
  status: "delivered" | "capability";
  body: string;
  systems: string[];
};

export const industries: Industry[] = [
  {
    name: "Manufacturing",
    status: "delivered",
    body: "Multi-unit factories with shift workers, step-based production and complex payroll. This is where our largest system runs today.",
    systems: ["Biometric attendance & shift payroll", "Production tracking", "Multi-UoM inventory", "Purchase approvals"],
  },
  {
    name: "Logistics & Fleet",
    status: "delivered",
    body: "Companies that run their own vehicles: maintenance schedules, fuel, drivers and document renewals.",
    systems: ["Fleet management", "GPS location ingestion", "Reminder engines"],
  },
  {
    name: "Retail & Distribution",
    status: "capability",
    body: "Sales, purchasing, stock across warehouses and approval chains, which are the same building blocks we run in production.",
    systems: ["Sales & purchase workflows", "Warehouse inventory", "Field sales app"],
  },
  {
    name: "Education",
    status: "capability",
    body: "Attendance, records and results for schools and training institutes, built on the same attendance and reporting engines.",
    systems: ["Attendance tracking", "Student records", "Results & reports"],
  },
  {
    name: "Professional Services",
    status: "capability",
    body: "Firms that need HR, approvals, documents and client portals instead of email and spreadsheets.",
    systems: ["HR & leave", "Client portals", "Document workflows"],
  },
];

export const processSteps = [
  { n: "01", title: "Discover", body: "Understand the business, the people, the constraints and the goals, including the exceptions nobody writes down." },
  { n: "02", title: "Architect", body: "Design the data model, workflows, integrations and hosting. Decide what is configuration and what is code." },
  { n: "03", title: "Design", body: "Shape interfaces around real operational work: fewer steps, clear states, the right data in front of each role." },
  { n: "04", title: "Engineer", body: "Build modules, services, APIs and apps in small, reviewable slices that go live one at a time." },
  { n: "05", title: "Validate", body: "Test with real data and real users: functionality, edge cases, permissions, performance and recovery." },
  { n: "06", title: "Deploy & evolve", body: "Deploy, monitor and back up, then keep improving the system as the business changes." },
] as const;

export type Solution = {
  slug: string;
  name: string;
  summary: string;
  includes: string[];
  forWho: string;
  caseStudy: string;
};

/** Productized offerings, each derived from a system Ubaytech has in production. */
export const solutions: Solution[] = [
  {
    slug: "hrms-payroll",
    name: "Factory HRMS & Shift Payroll Suite",
    summary:
      "Biometric attendance, shifts and payroll, ready to deploy for multi-unit workforces with permanent and daily-wage workers.",
    includes: [
      "ZKTeco ADMS device integration",
      "Shift and day-off management",
      "Daily, weekly and monthly payroll",
      "Dashboards and Excel exports",
      "Full source code handover",
    ],
    forWho: "Factories and mills with shift-based workforces",
    caseStudy: "factory-hrms-payroll",
  },
  {
    slug: "production-inventory",
    name: "Production & Inventory Control",
    summary: "Step-based production tracking with template-level and multi-unit inventory, plus warehouse dashboards.",
    includes: ["Production templates and step logs", "Multi-UoM stock", "Warehouse dashboards", "Shop-floor portal"],
    forWho: "Manufacturers with multi-step production",
    caseStudy: "production-inventory-tracking",
  },
  {
    slug: "field-app",
    name: "Field Workforce App",
    summary: "A Flutter app connected to your ERP or backend through a secure API, for attendance, sales, purchasing and notifications.",
    includes: ["Android & iOS app", "JWT-secured backend API", "Push notifications", "OTP password recovery"],
    forWho: "Teams that work away from a desk",
    caseStudy: "field-workforce-mobile-app",
  },
  {
    slug: "fleet",
    name: "Fleet Management",
    summary: "Vehicles, drivers, fuel and maintenance with date and odometer reminders and an admin dashboard.",
    includes: ["Vehicle & driver registry", "Fuel logs with km/l", "Maintenance reminders", "Document expiry alerts"],
    forWho: "Companies running their own vehicles",
    caseStudy: "fleet-management",
  },
  {
    slug: "approvals",
    name: "Purchase & Sales Approval Workflows",
    summary: "Multi-role approval chains with full tracking, replacing approvals by phone and chat.",
    includes: ["Requester → Manager → Purchaser flow", "Two-step sales approval", "Change audit channel", "Portal access"],
    forWho: "Companies that need control over spending and sales",
    caseStudy: "glassware-erp-platform",
  },
];
