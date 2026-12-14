export type ServiceVisual =
  | "erp"
  | "architecture"
  | "mobile"
  | "web"
  | "integration"
  | "deploy";

export type Service = {
  slug: string;
  index: string;
  title: string;
  navLabel: string;
  headline: string;
  summary: string;
  intro: string;
  highlights: string[];
  visual: ServiceVisual;
  problems: { title: string; body: string }[];
  capabilityGroups: { title: string; items: string[] }[];
  approach: { title: string; body: string }[];
  deliverables: string[];
  stack: string[];
  relatedWork: string[];
  cta: string;
  meta: { title: string; description: string };
};

export const services: Service[] = [
  {
    slug: "custom-software",
    index: "01",
    title: "Custom Software Development",
    navLabel: "Custom Software",
    headline: "Business software for the processes off-the-shelf tools can't handle.",
    summary:
      "We design and build management systems, internal tools and multi-user platforms with complex business logic, role-based access and integrations, from the data model up.",
    intro:
      "When a process is specific to your business, forcing it into a generic tool creates workarounds that cost more than building it properly. We engineer custom systems with clear data models, explicit business rules and permissions, and we plan for the next three years of change, not only the first release.",
    highlights: [
      "Business management systems",
      "Workflow automation",
      "Role-based access control",
      "Legacy modernization",
    ],
    visual: "architecture",
    problems: [
      {
        title: "Critical work depends on spreadsheets",
        body: "Shared files with formulas only one person understands. We turn them into systems with validated inputs, history and permissions.",
      },
      {
        title: "Several tools that don't talk",
        body: "Teams re-type the same data into three places. We design one system with clean integration points.",
      },
      {
        title: "A legacy system nobody can change",
        body: "We modernize step by step: wrap the old system in an API, migrate the data, then replace it module by module.",
      },
    ],
    capabilityGroups: [
      {
        title: "What we build",
        items: [
          "Business management systems",
          "Enterprise and internal applications",
          "SaaS platforms",
          "Multi-tenant applications",
          "Custom dashboards and reporting",
          "Internal business tools",
        ],
      },
      {
        title: "How it's engineered",
        items: [
          "Explicit domain and data modelling",
          "Complex business rules and calculations",
          "Role-based access control",
          "Audit trails and change logs",
          "Third-party integrations",
          "Legacy system modernization",
        ],
      },
    ],
    approach: [
      { title: "Discovery", body: "Requirements, constraints, users and the rules that must never break." },
      { title: "Architecture", body: "Data model, service boundaries, integrations and hosting decided up front." },
      { title: "Iterative delivery", body: "Working software every sprint, reviewed with the people who will use it." },
      { title: "Production and evolution", body: "Deployment, monitoring, backups and a roadmap for what comes next." },
    ],
    deliverables: [
      "Requirements and architecture document",
      "Data model and API design",
      "Production application",
      "Admin and role management",
      "Automated backups and deployment",
      "Source code and documentation",
    ],
    stack: ["Python", "Django", "FastAPI", "Node.js", "TypeScript", "React", "Next.js", "PostgreSQL", "Docker"],
    relatedWork: ["fleet-management", "factory-hrms-payroll"],
    cta: "Discuss your requirements",
    meta: {
      title: "Custom Software Development",
      description:
        "Custom business software, internal tools, SaaS and multi-tenant platforms with complex business logic, role-based access and integrations.",
    },
  },
  {
    slug: "web-applications",
    index: "02",
    title: "Web Application Development",
    navLabel: "Web Applications",
    headline: "Full-stack web applications, from portal to platform.",
    summary:
      "Customer portals, admin systems, dashboards and SaaS products, built with modern TypeScript front ends and Python or Node.js back ends.",
    intro:
      "We build web applications that hold up under real use: typed front ends, well-defined APIs, authentication and permissions done properly, and interfaces designed around the work people need to get done.",
    highlights: ["Customer and staff portals", "Admin systems and dashboards", "SaaS and multi-tenant", "API-first back ends"],
    visual: "web",
    problems: [
      {
        title: "Customers and staff need self-service",
        body: "Role-based portals let warehouse staff, managers or customers see exactly what they need, and nothing more.",
      },
      {
        title: "Data without visibility",
        body: "Operational dashboards turn the database into decisions, with filters, drill-downs and exports.",
      },
      {
        title: "A product idea that needs a platform",
        body: "We take SaaS ideas from first version to a multi-tenant architecture with billing and admin.",
      },
    ],
    capabilityGroups: [
      {
        title: "Front end",
        items: ["React", "Next.js", "Vue", "TypeScript", "Component architecture", "Accessible, responsive UI"],
      },
      {
        title: "Back end",
        items: ["Python (Django, FastAPI)", "Node.js", "REST APIs", "Authentication and sessions", "Background jobs", "PostgreSQL"],
      },
      {
        title: "Product types",
        items: [
          "SaaS platforms",
          "Enterprise dashboards",
          "Customer and supplier portals",
          "Admin systems",
          "Real-time views",
          "Payment integrations",
        ],
      },
    ],
    approach: [
      { title: "Typed end to end", body: "Shared types and validated inputs reduce whole classes of bugs." },
      { title: "Performance as a feature", body: "Server rendering, caching and lean bundles keep pages fast on ordinary connections." },
      { title: "Accessible by default", body: "Semantic HTML, keyboard support and readable contrast are part of the build." },
    ],
    deliverables: ["Production web application", "API documentation", "Admin panel", "Deployment pipeline", "Source code"],
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Python", "Node.js", "PostgreSQL"],
    relatedWork: ["production-inventory-tracking", "glassware-erp-platform"],
    cta: "Start a web project",
    meta: {
      title: "Web Application Development",
      description:
        "Full-stack web application development: customer portals, admin systems, dashboards and SaaS platforms with React, Next.js, TypeScript, Python and Node.js.",
    },
  },
  {
    slug: "mobile-apps",
    index: "03",
    title: "Mobile Application Development",
    navLabel: "Mobile Apps",
    headline: "Mobile apps that are part of the business system, not a separate island.",
    summary:
      "We build cross-platform mobile apps in Flutter that connect to ERPs, custom backends and third-party services through secure APIs: attendance, sales, purchasing, field work and notifications.",
    intro:
      "A business app is only as good as the system behind it. We design the mobile experience and the API it depends on together: token-based authentication, offline-tolerant storage, push notifications and endpoints shaped for how people use a phone in the field.",
    highlights: [
      "Flutter for Android and iOS",
      "JWT-secured backend APIs",
      "Push notifications",
      "Offline-tolerant local storage",
    ],
    visual: "mobile",
    problems: [
      {
        title: "Field staff can't reach the ERP",
        body: "Sales reps, supervisors and drivers work away from a desk. We give them a focused app that reads and writes to the same ERP.",
      },
      {
        title: "Unreliable connectivity",
        body: "We cache data locally, queue actions and sync when the connection returns, so work isn't lost.",
      },
      {
        title: "Security of business data on phones",
        body: "Short-lived access tokens, refresh-token rotation, secure on-device storage and OTP-based password recovery.",
      },
    ],
    capabilityGroups: [
      {
        title: "App engineering",
        items: [
          "Flutter (Android and iOS)",
          "Riverpod state management",
          "go_router navigation",
          "Build flavors (dev, QA, production)",
          "Local storage with Hive",
          "Secure storage for credentials",
        ],
      },
      {
        title: "Backend and integration",
        items: [
          "REST API design and development",
          "JWT access and refresh tokens",
          "OTP verification and password reset",
          "Firebase Cloud Messaging",
          "Batch GPS location ingestion",
          "Attendance, sales and purchase endpoints",
        ],
      },
      {
        title: "Lifecycle",
        items: [
          "UX for field and floor users",
          "Internal distribution and testing",
          "Store release preparation",
          "Maintenance and OS updates",
        ],
      },
    ],
    approach: [
      { title: "API contract first", body: "Endpoints and payloads are agreed before screens are built, so app and backend move in parallel." },
      { title: "Design for the field", body: "Large touch targets, few steps and clear states for users on the move." },
      { title: "Resilient by default", body: "Connectivity checks, retries and local caching are built in from the first build." },
    ],
    deliverables: [
      "Android and iOS builds from one codebase",
      "Documented REST API",
      "Push notification setup",
      "Environment flavors for dev, QA and production",
      "Source code and build instructions",
    ],
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "Hive", "Firebase Cloud Messaging", "REST", "JWT"],
    relatedWork: ["field-workforce-mobile-app", "glassware-erp-platform"],
    cta: "Talk to a mobile engineer",
    meta: {
      title: "Mobile App Development (Flutter) Connected to ERP",
      description:
        "Flutter mobile apps for Android and iOS connected to ERPs and business systems through JWT-secured APIs, with push notifications and offline-tolerant storage.",
    },
  },
  {
    slug: "erp-systems",
    index: "04",
    title: "ERP & Business Systems",
    navLabel: "ERP Systems",
    headline: "ERP and operations systems, engineered around how your company actually works.",
    summary:
      "We connect sales, purchasing, inventory, production, HR and payroll in one system. We either extend a proven ERP platform such as Odoo or build a custom one, whichever fits the business better.",
    intro:
      "Most ERP projects fail at the edges: the approval nobody modelled, the payroll rule that lives in a spreadsheet, the device on the factory floor that never got connected. We start there. We aren't tied to one product. We pick the platform that fits, whether that's an open-source ERP such as Odoo, a custom system on Django, FastAPI or Node.js, or a mix of both, and we write the custom logic your operation needs.",
    highlights: [
      "Platform-agnostic: open-source or custom-built",
      "Approval workflows and role-based access",
      "Dashboards and advanced reporting",
      "Hardware, API and mobile integration",
    ],
    visual: "erp",
    problems: [
      {
        title: "Approvals happen outside the system",
        body: "Sales orders and purchase requests are approved by phone or chat, so nobody can see who approved what. We model the real chain (requester, manager, purchaser) as workflows with a full audit trail.",
      },
      {
        title: "Payroll lives in spreadsheets",
        body: "Shift work, overtime, day-off swaps and daily-wage workers rarely fit a standard payroll app. We build payroll engines that follow your actual wage rules and lock closed periods.",
      },
      {
        title: "Stock does not match the shop floor",
        body: "Production steps consume raw materials and output semi-finished goods that standard inventory cannot see. We add production tracking, template-level products and multi-unit-of-measure stock.",
      },
      {
        title: "Data from devices never reaches the system",
        body: "Biometric terminals, mobile apps and external systems each keep their own records. We connect them through push protocols and secured APIs, so there is one source of truth.",
      },
    ],
    capabilityGroups: [
      {
        title: "Implementation",
        items: [
          "Business requirement analysis",
          "Platform selection: off-the-shelf, open-source or custom",
          "Workflow implementation",
          "Company-wide rollout by unit or department",
          "Data migration from spreadsheets and legacy systems",
        ],
      },
      {
        title: "Customization",
        items: [
          "Custom modules, models and business logic",
          "Multi-step approval workflows",
          "PDF reports and Excel exports",
          "Scheduled and automated jobs",
          "Operational dashboards",
          "Company branding and UI customization",
        ],
      },
      {
        title: "Integrations",
        items: [
          "REST APIs with JWT authentication",
          "Mobile application backends",
          "Biometric devices (ZKTeco ADMS)",
          "Push notifications",
          "Payment and banking exports",
          "Third-party and e-commerce systems",
        ],
      },
      {
        title: "Platforms we work with",
        items: [
          "Custom ERP on Python (Django, FastAPI) or Node.js",
          "Odoo (Community)",
          "PostgreSQL",
          "Role-based access and multi-unit data separation",
          "Automated backups and performance tuning",
        ],
      },
    ],
    approach: [
      {
        title: "Map the operation first",
        body: "We walk through each department's real process, including the exceptions, before choosing a platform or writing code.",
      },
      {
        title: "Choose the platform on merit",
        body: "Open-source ERP when it covers most of the need, custom-built when it doesn't. We don't sell a product, we solve the problem.",
      },
      {
        title: "Ship in working slices",
        body: "Each module goes live on its own (attendance before payroll, purchase requests before dashboards), so users adopt the system step by step.",
      },
      {
        title: "Stay after go-live",
        body: "We monitor real usage, fix edge cases quickly and keep extending the system as the business changes.",
      },
    ],
    deliverables: [
      "Process and module map",
      "Deployed, configured system",
      "Custom modules with source code",
      "Role and access-rights matrix",
      "Migrated master data",
      "Reports, exports and dashboards",
      "User training and handover documentation",
      "Post-go-live support period",
    ],
    stack: ["Python", "Django", "FastAPI", "Node.js", "PostgreSQL", "Odoo", "Docker", "Linux"],
    relatedWork: ["glassware-erp-platform", "factory-hrms-payroll", "production-inventory-tracking"],
    cta: "Discuss your ERP project",
    meta: {
      title: "ERP & Business Systems Development",
      description:
        "ERP and business systems for sales, purchasing, inventory, production, HR and payroll. We build custom systems or extend open-source platforms such as Odoo, with workflows, dashboards and APIs.",
    },
  },
  {
    slug: "api-integration",
    index: "05",
    title: "API & System Integration",
    navLabel: "API Integration",
    headline: "Connect every system, device and app to one source of truth.",
    summary:
      "We design secure APIs, connect devices and third-party platforms, and keep data synchronized between ERP, mobile apps and external services.",
    intro:
      "Integration is where business systems usually break: duplicated records, silent sync failures, tokens that never expire. We build integrations with authentication, retries, logging and clear ownership of each piece of data.",
    highlights: ["REST APIs and webhooks", "Device integration", "Data synchronization", "API security"],
    visual: "integration",
    problems: [
      {
        title: "Duplicate data entry",
        body: "The same order or employee typed into several systems. We sync them automatically, in the right direction.",
      },
      {
        title: "Hardware on an island",
        body: "Biometric terminals and devices with their own software. We receive their data directly over their native protocol.",
      },
      {
        title: "Fragile point-to-point scripts",
        body: "We replace one-off scripts with documented, authenticated APIs and retry-safe processing.",
      },
    ],
    capabilityGroups: [
      {
        title: "APIs",
        items: ["REST API development", "Webhooks", "JWT authentication", "Refresh-token rotation", "Rate limiting", "API documentation"],
      },
      {
        title: "Integration",
        items: [
          "ERP integrations",
          "Device protocols (ZKTeco ADMS)",
          "Payment and bank exports",
          "Push notifications",
          "Third-party platforms",
        ],
      },
      {
        title: "Reliability",
        items: ["Background and batch processing", "Retry on concurrent updates", "Command queues", "Logging and audit trails"],
      },
    ],
    approach: [
      { title: "Decide who owns the data", body: "Every field has one system of record. Sync direction is explicit." },
      { title: "Secure every call", body: "Token authentication, scoped permissions and input validation on the server." },
      { title: "Expect failure", body: "Idempotent processing, retries and logs make failures visible and recoverable." },
    ],
    deliverables: ["Integration architecture", "Secured API endpoints", "Sync jobs and monitoring", "API documentation"],
    stack: ["Python", "Node.js", "REST", "JWT", "PostgreSQL", "Firebase", "ZKTeco ADMS"],
    relatedWork: ["factory-hrms-payroll", "field-workforce-mobile-app"],
    cta: "Discuss an integration",
    meta: {
      title: "API Development & System Integration",
      description:
        "REST API development, ERP integration, device integration (ZKTeco ADMS), webhooks and data synchronization with JWT security, retries and audit logging.",
    },
  },
  {
    slug: "cloud-devops",
    index: "06",
    title: "Cloud, DevOps & Infrastructure",
    navLabel: "Cloud & DevOps",
    headline: "We run what we build, and plan for the day something fails.",
    summary:
      "Containerized deployments, Linux servers, reverse proxies, automated backups and monitoring, on the cloud or on a server at your own premises.",
    intro:
      "Software only creates value while it is running. We deploy on cloud servers or on-premise machines, automate backups to remote and cloud storage, and keep production systems patched, monitored and recoverable.",
    highlights: ["Docker deployments", "Linux and Nginx", "Automated backups", "Monitoring and recovery"],
    visual: "deploy",
    problems: [
      { title: "No tested backup", body: "Scheduled database backups to local, remote and cloud storage, with logs you can check." },
      { title: "Manual, risky deployments", body: "Repeatable, containerized deployments with staging before production." },
      { title: "Cloud or on-premise?", body: "We install on either, and help you choose based on connectivity, cost and data rules." },
    ],
    capabilityGroups: [
      {
        title: "Infrastructure",
        items: ["Docker and containerized deployments", "Linux server management", "Nginx reverse proxy and HTTPS", "Cloud and on-premise hosting"],
      },
      {
        title: "Operations",
        items: [
          "CI/CD pipelines",
          "Database management",
          "Automated backups (S3, Google Drive, Dropbox, remote server)",
          "Monitoring and alerting",
          "Performance optimization",
          "Session and idle-user security",
        ],
      },
    ],
    approach: [
      { title: "Reproducible", body: "Every environment is defined in configuration, not in someone's memory." },
      { title: "Recoverable", body: "Backups are automated, stored off-site and restorable." },
      { title: "Observable", body: "Logs and health checks tell us about a problem before your users do." },
    ],
    deliverables: ["Deployment architecture", "Production server setup", "Backup schedule and runbook", "Monitoring setup"],
    stack: ["Docker", "Linux", "Nginx", "PostgreSQL", "CI/CD", "Amazon S3", "Google Drive backup"],
    relatedWork: ["glassware-erp-platform"],
    cta: "Plan your deployment",
    meta: {
      title: "Cloud, DevOps & Infrastructure",
      description:
        "Docker deployments, Linux server management, Nginx, CI/CD, automated database backups and monitoring for business applications and ERP systems.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
