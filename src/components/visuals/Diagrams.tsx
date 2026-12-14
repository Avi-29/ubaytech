import { ArrowDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Layered architecture, top to bottom. Used for case studies and service pages. */
export function ArchitectureStack({
  layers,
  dark = true,
  className,
  title = "Architecture",
}: {
  layers: { layer: string; detail: string }[];
  dark?: boolean;
  className?: string;
  title?: string;
}) {
  return (
    <figure
      className={cn(
        "rounded-2xl border p-4 sm:p-6",
        dark ? "border-night-line bg-night text-white" : "border-line bg-surface text-ink",
        className,
      )}
    >
      <figcaption className={cn("mb-4 font-mono text-[0.68rem] uppercase tracking-[0.14em]", dark ? "text-night-muted" : "text-subtle")}>
        {title}
      </figcaption>
      <ol className="space-y-0">
        {layers.map((l, i) => (
          <li key={l.layer}>
            <div
              className={cn(
                "grid gap-1 rounded-xl border px-4 py-3 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-4",
                dark ? "border-night-line bg-night-2" : "border-line bg-paper/60",
                i === Math.floor(layers.length / 2) && (dark ? "border-brand/60" : "border-brand/40"),
              )}
            >
              <span className="flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-wider">
                <span className={cn("size-1.5 rounded-full", i === Math.floor(layers.length / 2) ? "bg-brand" : dark ? "bg-white/40" : "bg-ink/30")} />
                {l.layer}
              </span>
              <span className={cn("text-[0.9rem]", dark ? "text-white/80" : "text-ink-2")}>{l.detail}</span>
            </div>
            {i < layers.length - 1 && (
              <div className="flex justify-center py-1" aria-hidden>
                <ArrowDown className={cn("size-3.5", dark ? "text-white/25" : "text-ink/25")} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Horizontal flow of steps (wraps on small screens). */
export function WorkflowFlow({
  steps,
  className,
  activeIndex,
}: {
  steps: string[];
  className?: string;
  activeIndex?: number;
}) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-x-2 gap-y-3", className)}>
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[0.85rem]",
              i === activeIndex ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink-2",
            )}
          >
            <span className={cn("font-mono text-[0.65rem]", i === activeIndex ? "text-white/70" : "text-subtle")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            {s}
          </span>
          {i < steps.length - 1 && <ArrowRight aria-hidden className="size-3.5 text-subtle" />}
        </li>
      ))}
    </ol>
  );
}

/** Deployment architecture with CI/CD and backup targets. */
export function DeployDiagram({ className }: { className?: string }) {
  const pipeline = ["Commit", "Build image", "Test", "Staging", "Production"];
  return (
    <figure className={cn("rounded-2xl border border-night-line bg-night p-4 text-white sm:p-6", className)}>
      <figcaption className="mb-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-night-muted">
        Deployment architecture
      </figcaption>

      <div className="grid gap-3">
        <Row label="Clients" items={["Web browsers", "Mobile app", "Devices"]} />
        <Down />
        <Row label="Edge" items={["Nginx · HTTPS · reverse proxy"]} highlight />
        <Down />
        <div className="rounded-xl border border-night-line bg-night-2 p-3">
          <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-wider text-night-muted">Docker host · Linux</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {["App workers", "API service", "Scheduled jobs", "Long-polling"].map((x) => (
              <span key={x} className="rounded-lg border border-night-line px-2.5 py-2 text-center text-[0.78rem] text-white/85">
                {x}
              </span>
            ))}
          </div>
        </div>
        <Down />
        <div className="grid gap-3 sm:grid-cols-2">
          <Row label="Data" items={["PostgreSQL", "Filestore"]} />
          <Row label="Backups" items={["Local", "Remote", "S3", "Drive"]} />
        </div>
      </div>

      <div className="mt-6 border-t border-night-line pt-5">
        <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-wider text-night-muted">CI/CD pipeline</p>
        <ol className="flex flex-wrap items-center gap-2">
          {pipeline.map((p, i) => (
            <li key={p} className="flex items-center gap-2">
              <span
                className={cn(
                  "rounded-full px-3 py-1.5 text-[0.75rem]",
                  i === pipeline.length - 1 ? "bg-brand text-white" : "border border-night-line text-white/80",
                )}
              >
                {p}
              </span>
              {i < pipeline.length - 1 && <ArrowRight aria-hidden className="size-3 text-white/30" />}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}

function Row({ label, items, highlight }: { label: string; items: string[]; highlight?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2.5",
        highlight ? "border-brand/60 bg-brand/10" : "border-night-line bg-night-2",
      )}
    >
      <span className="w-full font-mono text-[0.65rem] uppercase tracking-wider text-night-muted sm:w-16">{label}</span>
      {items.map((x) => (
        <span key={x} className="rounded-md bg-white/5 px-2 py-1 text-[0.78rem] text-white/85">
          {x}
        </span>
      ))}
    </div>
  );
}

function Down() {
  return (
    <div className="flex justify-center" aria-hidden>
      <ArrowDown className="size-3.5 text-white/25" />
    </div>
  );
}

/** ERP modules connected around one database: shows integrated processes. */
export function ErpModuleMap({ className }: { className?: string }) {
  const flows = [
    { from: "Sales", to: "Inventory", note: "Delivery" },
    { from: "Purchase", to: "Inventory", note: "Receipt" },
    { from: "Inventory", to: "Production", note: "Raw materials" },
    { from: "Production", to: "Inventory", note: "Finished goods" },
    { from: "Attendance", to: "Payroll", note: "Worked hours" },
    { from: "Payroll", to: "Accounting", note: "Bank export" },
  ];
  return (
    <figure className={cn("rounded-2xl border border-line bg-surface p-4 text-ink sm:p-6", className)}>
      <figcaption className="mb-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-subtle">
        Integrated processes · one database
      </figcaption>
      <ul className="grid gap-2 sm:grid-cols-2">
        {flows.map((f) => (
          <li key={`${f.from}-${f.to}`} className="flex items-center gap-2 rounded-xl border border-line bg-paper/60 px-3 py-2.5 text-[0.85rem]">
            <span className="font-medium">{f.from}</span>
            <span className="flex flex-1 items-center gap-1 text-subtle" aria-hidden>
              <span className="h-px flex-1 bg-line" />
              <ArrowRight className="size-3" />
            </span>
            <span className="font-medium">{f.to}</span>
            <span className="sr-only">: </span>
            <span className="hidden rounded-full bg-ink/5 px-2 py-0.5 font-mono text-[0.62rem] text-muted xs:inline">{f.note}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-ink px-3 py-2.5 font-mono text-[0.72rem] text-white">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden />
        PostgreSQL · single source of truth
      </div>
    </figure>
  );
}
