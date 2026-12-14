import type { ServiceVisual as ServiceVisualKey } from "@/content/services";
import type { ProjectPreview as ProjectPreviewKey } from "@/content/projects";
import { AttendancePreview, BrowserPortal, FleetPreview, PhoneMockup, PlatformPreview, ProductionPreview } from "./UiPreviews";
import { ArchitectureStack, DeployDiagram } from "./Diagrams";
import { IntegrationDiagram } from "./IntegrationDiagram";

const customSoftwareLayers = [
  { layer: "Users & roles", detail: "Staff, managers, partners, with permissions per role" },
  { layer: "Interface", detail: "Web app, dashboards, mobile clients" },
  { layer: "Domain logic", detail: "Business rules, workflows, calculations, audit trail" },
  { layer: "Integration", detail: "REST APIs, webhooks, background jobs" },
  { layer: "Data", detail: "PostgreSQL, backups, reporting views" },
];

export function ServiceVisual({ kind, className }: { kind: ServiceVisualKey; className?: string }) {
  switch (kind) {
    case "erp":
      return <PlatformPreview className={className} />;
    case "architecture":
      return <ArchitectureStack layers={customSoftwareLayers} className={className} title="Typical system architecture" />;
    case "mobile":
      return (
        <div className={className}>
          <PhoneMockup />
        </div>
      );
    case "web":
      return <BrowserPortal className={className} />;
    case "integration":
      return <IntegrationDiagram className={className} />;
    case "deploy":
      return <DeployDiagram className={className} />;
  }
}

export function ProjectVisual({ kind, className }: { kind: ProjectPreviewKey; className?: string }) {
  switch (kind) {
    case "platform":
      return <PlatformPreview className={className} />;
    case "attendance":
      return <AttendancePreview className={className} />;
    case "mobile":
      return (
        <div className={className}>
          <PhoneMockup />
        </div>
      );
    case "production":
      return <ProductionPreview className={className} />;
    case "fleet":
      return <FleetPreview className={className} />;
  }
}
