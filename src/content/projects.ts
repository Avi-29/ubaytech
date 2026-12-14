/**
 * Case studies. Every fact here comes from Ubaytech's own delivered codebase
 * (the "glassware" Odoo 19 repository and the Flutter field app) or from
 * Ubaytech's commercial documents. The client is described, not named, until
 * they approve being named publicly. No business outcome figures are stated
 * until they have been confirmed with the client.
 *
 * To add a project: append an entry below. List page, detail page, sitemap and
 * related-work links all update automatically.
 */

export type ProjectCategory =
  | "ERP & Enterprise"
  | "HR & Payroll"
  | "Mobile Apps"
  | "API Integration"
  | "Automation"
  | "Web Applications";

export type ProjectPreview = "platform" | "attendance" | "mobile" | "production" | "fleet";

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  categories: ProjectCategory[];
  status: string;
  summary: string;
  context: string;
  challenge: string;
  requirements: string[];
  architecture: { layer: string; detail: string }[];
  implementation: { title: string; body: string }[];
  features: string[];
  stack: string[];
  facts: { label: string; value: string }[];
  preview: ProjectPreview;
  services: string[];
  featured: boolean;
};

const CLIENT = "Glassware manufacturer (multi-unit)";

export const projects: Project[] = [
  {
    slug: "glassware-erp-platform",
    title: "One unified ERP platform for a glassware manufacturer",
    client: CLIENT,
    industry: "Manufacturing",
    categories: ["ERP & Enterprise", "Automation"],
    status: "In production, actively developed",
    summary:
      "Sales, purchasing, inventory, production, HR, payroll and fleet consolidated into one system, with 24 custom modules in a single codebase.",
    context:
      "A multi-unit glassware manufacturer ran its operations across separate tools, paper approvals and spreadsheets. Management wanted one system that matched how the factory actually works, from purchase request to finished goods to payroll.",
    challenge:
      "Standard ERP modules covered only part of the operation. Production happens in ordered steps that output semi-finished products. Stock is counted in several units of measure. Purchases need a three-role approval chain. Hundreds of workers clock in on biometric devices across shifts that cross midnight.",
    requirements: [
      "Role-based approval chains for sales and purchasing",
      "Production steps that consume raw materials and produce intermediate goods",
      "Inventory visible at product-template level and in multiple units",
      "A portal for shop-floor and warehouse users without full back-office access",
      "A full change history on tracked records",
      "Company branding throughout, usable on tablets",
    ],
    architecture: [
      { layer: "Users", detail: "Back-office users, portal users on the shop floor, Flutter mobile app" },
      { layer: "Presentation", detail: "Odoo web client, OWL dashboards, role-based portal home, responsive theme" },
      { layer: "Business modules", detail: "Sales approval, purchase requests, production tracker, inventory extensions, HR and payroll, fleet" },
      { layer: "Integration", detail: "JWT-secured mobile API, ZKTeco ADMS endpoint, Firebase notifications" },
      { layer: "Data", detail: "PostgreSQL, automated backups to local, remote and cloud storage" },
    ],
    implementation: [
      {
        title: "Workflow modules",
        body: "A two-step sales order approval and an internal purchase request flow (Requester → Manager → Purchaser), each with mail-thread tracking so every decision is recorded.",
      },
      {
        title: "Inventory and production",
        body: "A Base Product concept exposes inventory at the template level before a variant is chosen. A multi-UoM quant layer tracks stock per product, location and unit. A production tracker models ordered steps with raw materials and outputs.",
      },
      {
        title: "Audit and governance",
        body: "A changelog module sends every tracked field change (who, when, old → new) to a protected Discuss channel, with an audit dashboard.",
      },
      {
        title: "Experience",
        body: "A role-based portal home shows each user only the modules they can access. Debranding and a responsive theme make the system feel like the company's own.",
      },
    ],
    features: [
      "Two-step sales order approval",
      "Three-role internal purchase requests",
      "Production templates with ordered steps",
      "Template-level and multi-UoM inventory",
      "Inventory and warehouse OWL dashboards",
      "Role-based portal home",
      "Field-change audit channel",
      "Automated database backups",
      "Idle-user auto logout",
    ],
    stack: ["Odoo 19", "Python", "PostgreSQL", "OWL", "XML / QWeb", "JavaScript", "Flutter"],
    facts: [
      { label: "Platform", value: "Odoo 19" },
      { label: "Modules in codebase", value: "24" },
      { label: "Commits", value: "416 (to Dec 2026)" },
      { label: "Status", value: "In production" },
    ],
    preview: "platform",
    services: ["erp-systems", "custom-software", "cloud-devops"],
    featured: true,
  },
  {
    slug: "factory-hrms-payroll",
    title: "Factory HRMS, biometric attendance & shift payroll",
    client: CLIENT,
    industry: "Manufacturing",
    categories: ["HR & Payroll", "ERP & Enterprise", "API Integration"],
    status: "In production; offered as a turnkey suite",
    summary:
      "ZKTeco devices push attendance straight into the ERP. Shift rules turn raw punches into attendance, and payroll runs daily, weekly and monthly with bank-ready exports.",
    context:
      "The manufacturer employs permanent staff and daily-wage workers across several units and shifts, including night shifts that cross midnight. Attendance was collected on biometric terminals but processed by hand.",
    challenge:
      "Raw device punches had to become reliable check-in and check-out pairs, under shift-specific rules, before payroll could trust them. Payroll itself has overtime, attendance bonuses, day-off swaps, advances, penalties and closed-period locks.",
    requirements: [
      "Real-time attendance from biometric devices, with no middleware PC",
      "Shifts: general, morning, 12-hour and night (crossing midnight)",
      "Day-off history, back-dated changes and swap days",
      "Daily, weekly and monthly payroll for different worker types",
      "Excel exports for bank transfer, overtime and approvals",
      "Access separated by unit",
    ],
    architecture: [
      { layer: "Devices", detail: "ZKTeco terminals (face and fingerprint) using the ADMS push protocol" },
      { layer: "Ingestion", detail: "Odoo HTTP endpoint, command queue, bulk OPERLOG processing with retry" },
      { layer: "Attendance", detail: "Single-punch processor, shift rules, auto checkout, day-off and swap logic" },
      { layer: "Payroll", detail: "Salary structures, daily, weekly and monthly runs, adjustments, period locks" },
      { layer: "Output", detail: "Dashboards, approval sheets (PDF and Excel), bank and overtime exports" },
    ],
    implementation: [
      {
        title: "Direct device integration",
        body: "Devices push to the ERP over ADMS. The system manages the device register, online status, a command queue (reboot, sync, clear), and fingerprint and face template enrolment.",
      },
      {
        title: "Shift-aware attendance",
        body: "A single-punch processor pairs raw punches into check-ins and check-outs, applies auto-checkout rules and handles night shifts that cross midnight.",
      },
      {
        title: "Payroll engine",
        body: "Configurable salary structures (basic, HRA, travel, medical), overtime in whole hours, attendance bonus by section, supplementary payslips and month lock and unlock.",
      },
      {
        title: "Reporting",
        body: "An attendance dashboard with a Day View, an employee KPI dashboard, and register-format Excel exports by department and gender.",
      },
    ],
    features: [
      "ZKTeco ADMS real-time push",
      "Fingerprint and face template management",
      "Night shifts across midnight",
      "Auto attendance wizard for date ranges",
      "Daily, weekly and monthly payroll",
      "Overtime and attendance bonus rules",
      "Supplementary payslips",
      "Payroll month lock",
      "Bank-transfer Excel export",
      "Employee ID badge printing",
    ],
    stack: ["Odoo 19", "Python", "PostgreSQL", "OWL", "XML / QWeb", "ZKTeco ADMS"],
    facts: [
      { label: "Modules", value: "11 (8 custom-built)" },
      { label: "Python", value: "≈15,000 lines" },
      { label: "XML views & reports", value: "≈7,400 lines" },
      { label: "JavaScript", value: "≈2,200 lines" },
    ],
    preview: "attendance",
    services: ["erp-systems", "api-integration"],
    featured: true,
  },
  {
    slug: "field-workforce-mobile-app",
    title: "Flutter field app connected to the ERP",
    client: CLIENT,
    industry: "Manufacturing",
    categories: ["Mobile Apps", "API Integration"],
    status: "Built and deployed for internal use",
    summary:
      "A Flutter app gives staff attendance, sales and purchase workflows on their phones, backed by a JWT-secured API built directly into the ERP.",
    context:
      "Supervisors and field staff needed to act on ERP data (attendance, products, purchase requests, sales) away from a desk, without full back-office access.",
    challenge:
      "Business data had to leave the ERP securely. The app needed to work on unreliable connections, notify users of approvals in real time, and support password recovery without an administrator.",
    requirements: [
      "Token-based authentication with refresh rotation",
      "Attendance, product, purchase and sales endpoints",
      "Push notifications for workflow events",
      "OTP verification and password reset",
      "Batch GPS location ingestion for tracking",
      "Separate dev, QA and production builds",
    ],
    architecture: [
      { layer: "Mobile app", detail: "Flutter, Riverpod, go_router, Dio, Hive, secure storage" },
      { layer: "Auth", detail: "JWT access tokens with refresh-token rotation and revocation" },
      { layer: "API", detail: "Odoo HTTP controllers: attendance, products, purchase, sales, profile, OTP" },
      { layer: "ERP", detail: "Odoo 19 business modules and PostgreSQL" },
      { layer: "Messaging", detail: "Firebase Cloud Messaging for push notifications" },
    ],
    implementation: [
      {
        title: "API inside the ERP",
        body: "Endpoints live inside the ERP, so they use the same models, access rules and business logic as the web client. Nothing is duplicated.",
      },
      {
        title: "Secure by design",
        body: "Bearer-token validation on every protected route, refresh tokens that rotate, and tokens invalidated when a password changes.",
      },
      {
        title: "Resilient client",
        body: "Connectivity checks, local storage with Hive and secure credential storage keep the app usable when the network isn't.",
      },
    ],
    features: [
      "Attendance from the phone",
      "Purchase requests and approvals",
      "Sales workflows",
      "Product lookup",
      "Push notifications",
      "OTP password recovery",
      "GPS location batching",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "Hive", "Firebase", "Odoo API", "JWT"],
    facts: [
      { label: "Platform", value: "Android & iOS (Flutter)" },
      { label: "Backend", value: "Odoo 19 REST API" },
      { label: "Auth", value: "JWT + refresh rotation" },
      { label: "Distribution", value: "Internal" },
    ],
    preview: "mobile",
    services: ["mobile-apps", "api-integration", "erp-systems"],
    featured: true,
  },
  {
    slug: "production-inventory-tracking",
    title: "Production tracking & inventory dashboards",
    client: CLIENT,
    industry: "Manufacturing",
    categories: ["ERP & Enterprise", "Web Applications"],
    status: "In production",
    summary:
      "Step-by-step production templates, template-level inventory and a multi-unit stock layer, surfaced in OWL dashboards and a shop-floor portal.",
    context:
      "Glass products move through several production steps, each consuming materials and producing intermediate goods whose final variant is often decided later.",
    challenge:
      "Standard inventory tracks finished variants in a single unit of measure. The factory needed to see stock at every step, in the units the floor actually uses.",
    requirements: [
      "Production templates with ordered steps",
      "Raw materials and output per step, with optional auto-send to the next step",
      "Inventory at product-template level",
      "Stock per product, location and unit of measure",
      "A portal interface for warehouse staff",
    ],
    architecture: [
      { layer: "Interface", detail: "OWL dashboards (templates sidebar, live step cards), inventory portal" },
      { layer: "Production", detail: "Templates, steps and logs; final-product steps" },
      { layer: "Inventory", detail: "Base Product model, product.uom.quant multi-UoM layer" },
      { layer: "Core", detail: "Odoo stock, product and portal" },
    ],
    implementation: [
      {
        title: "Production model",
        body: "Templates hold ordered steps. Each step defines raw materials, a location, an output product and an auto-send flag.",
      },
      {
        title: "Inventory layer",
        body: "A Base Product wraps a product template and combines stock across variants. A parallel multi-UoM quant model records quantities per unit.",
      },
      {
        title: "Dashboards",
        body: "A master inventory dashboard with per-warehouse cards, finished-goods breakdowns and expected orders.",
      },
    ],
    features: [
      "Production templates and step logs",
      "Live step dashboard",
      "Template-level stock",
      "Multi-UoM quantities",
      "Warehouse KPI dashboard",
      "Inventory portal for shop-floor users",
    ],
    stack: ["Odoo 19", "Python", "OWL", "JavaScript", "PostgreSQL"],
    facts: [
      { label: "Platform", value: "Odoo 19" },
      { label: "UI", value: "OWL dashboards + portal" },
      { label: "Status", value: "In production" },
    ],
    preview: "production",
    services: ["erp-systems", "web-applications"],
    featured: false,
  },
  {
    slug: "fleet-management",
    title: "Fleet & vehicle management for a 100+ vehicle fleet",
    client: CLIENT,
    industry: "Manufacturing & Logistics",
    categories: ["ERP & Enterprise", "Automation"],
    status: "In production",
    summary:
      "Vehicles, drivers, fuel, spare parts, oil changes and document renewals in one module, with a reminder engine and an admin dashboard.",
    context:
      "The company operates a fleet of more than 100 vehicles. Maintenance and document renewals were tracked by hand.",
    challenge:
      "Maintenance depends on both dates and odometer readings, and missed licence or document renewals have legal consequences.",
    requirements: [
      "Vehicle master data with configurable types",
      "Driver assignment history linked to employees",
      "Fuel logs with mileage calculation",
      "Spare part and oil change logs",
      "Reminders by due date or odometer",
      "Document and licence expiry alerts",
    ],
    architecture: [
      { layer: "Interface", detail: "Admin dashboard and Odoo views" },
      { layer: "Domain", detail: "Vehicles, types, drivers, fuel, parts and oil-change logs" },
      { layer: "Automation", detail: "Shared due-date and odometer reminder engine, mail notifications" },
      { layer: "Core", detail: "Odoo HR and mail" },
    ],
    implementation: [
      {
        title: "One reminder engine",
        body: "Spare-part and oil-change logs share one engine that triggers on either a due date or an odometer threshold.",
      },
      {
        title: "Automatic mileage",
        body: "Fuel logs calculate km/l automatically, which makes abnormal consumption visible.",
      },
    ],
    features: [
      "Vehicle and type registry",
      "Driver assignment history",
      "Fuel logs with km/l",
      "Spare part and oil change tracking",
      "Due-date and odometer reminders",
      "Licence and document alerts",
      "Admin dashboard",
    ],
    stack: ["Odoo 19", "Python", "OWL", "PostgreSQL"],
    facts: [
      { label: "Fleet size", value: "100+ vehicles" },
      { label: "Platform", value: "Odoo 19" },
      { label: "Status", value: "In production" },
    ],
    preview: "fleet",
    services: ["erp-systems", "custom-software"],
    featured: false,
  },
];

export const projectCategories: ProjectCategory[] = [
  "ERP & Enterprise",
  "HR & Payroll",
  "Mobile Apps",
  "API Integration",
  "Automation",
  "Web Applications",
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
