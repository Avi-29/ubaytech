"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const nodes = [
  { id: "erp", label: "ERP / core system", protocol: "Models · rules", detail: "System of record for orders, stock, employees and payroll. Every integration reads and writes through its business rules." },
  { id: "mobile", label: "Mobile app", protocol: "REST · JWT", detail: "Flutter app calls authenticated endpoints with short-lived access tokens and rotating refresh tokens." },
  { id: "devices", label: "Biometric devices", protocol: "ZKTeco ADMS", detail: "Terminals push punches over their native protocol; a command queue sends sync and reboot commands back." },
  { id: "push", label: "Push notifications", protocol: "Firebase FCM", detail: "Workflow events such as approvals and confirmations are delivered to users' phones in real time." },
  { id: "bank", label: "Bank & finance", protocol: "Excel export", detail: "Net pay and transfer files are generated in the format the bank and accounts team expect." },
  { id: "third", label: "Third-party systems", protocol: "REST · webhooks", detail: "E-commerce, payment and partner platforms connect through documented, authenticated endpoints." },
  { id: "portal", label: "Web portal", protocol: "HTTP · sessions", detail: "Role-based portal for staff and partners who need specific data, not the full back office." },
] as const;

export function IntegrationDiagram({ className }: { className?: string }) {
  const [active, setActive] = useState<string>("mobile");
  const current = nodes.find((n) => n.id === active) ?? nodes[0];

  const positions = nodes.map((_, i) => {
    const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(angle) * 38, y: 50 + Math.sin(angle) * 38 };
  });

  return (
    <figure className={cn("rounded-2xl border border-night-line bg-night p-4 text-white sm:p-6", className)}>
      <figcaption className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-night-muted">
        <span>Integration architecture</span>
        <span className="normal-case tracking-normal">Select a system</span>
      </figcaption>

      <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#26262b" strokeWidth="0.25" strokeDasharray="1 1.5" />
          {positions.map((p, i) => {
            const on = nodes[i].id === active;
            return (
              <line
                key={nodes[i].id}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                stroke={on ? "#e1232b" : "#2c2c32"}
                strokeWidth={on ? 0.6 : 0.35}
                strokeDasharray={on ? "1.2 1.2" : undefined}
                className={on ? "animate-dash" : undefined}
              />
            );
          })}
        </svg>

        <div className="absolute left-1/2 top-1/2 flex size-[30%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl bg-brand text-center shadow-[0_0_0_8px_rgb(225_35_43/0.12)]">
          <span className="font-mono text-[0.55rem] uppercase tracking-widest text-white/75 sm:text-[0.62rem]">API layer</span>
          <span className="mt-0.5 text-[0.75rem] font-semibold leading-tight sm:text-sm">Auth · Validation · Logs</span>
        </div>

        {nodes.map((n, i) => {
          const on = n.id === active;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(n.id)}
              onMouseEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2 py-1.5 text-center transition-colors sm:px-3 sm:py-2",
                on ? "border-brand bg-night-2 text-white" : "border-night-line bg-night-2/90 text-white/75 hover:text-white",
              )}
              style={{ left: `${positions[i].x}%`, top: `${positions[i].y}%` }}
            >
              <span className="block whitespace-nowrap text-[0.68rem] font-medium sm:text-[0.8rem]">{n.label}</span>
              <span className="block whitespace-nowrap font-mono text-[0.55rem] text-night-muted sm:text-[0.62rem]">{n.protocol}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-night-line bg-night-2 p-4" aria-live="polite">
        <p className="text-sm font-medium">
          {current.label} <span className="font-mono text-[0.7rem] text-brand">· {current.protocol}</span>
        </p>
        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-white/70">{current.detail}</p>
      </div>
    </figure>
  );
}
