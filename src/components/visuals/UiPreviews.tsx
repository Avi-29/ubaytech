/**
 * Illustrative interfaces, coded (not screenshots), that mirror the structure of
 * systems Ubaytech has built. All figures are sample data and each preview is
 * labelled as such where it is shown.
 */
import { cn } from "@/lib/cn";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { CountUp } from "@/components/ui/CountUp";

/** Stagger delay for entrance animations. */
const d = (ms: number, flashMs?: number) =>
  ({ "--d": `${ms}ms`, ...(flashMs !== undefined ? { "--fd": `${flashMs}ms` } : {}) }) as React.CSSProperties;

export function AppWindow({
  title,
  children,
  className,
  dark,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <AnimateOnView
      className={cn(
        "overflow-hidden rounded-2xl border shadow-[0_30px_80px_-40px_rgb(11_11_12/0.45)]",
        dark ? "border-night-line bg-night-2 text-white" : "border-line bg-surface text-ink",
        className,
      )}
    >
      <div className={cn("flex items-center gap-3 border-b px-4 py-2.5", dark ? "border-night-line" : "border-line bg-paper/60")}>
        <div className="flex gap-1.5" aria-hidden>
          <span className={cn("size-2.5 rounded-full", dark ? "bg-white/15" : "bg-ink/10")} />
          <span className={cn("size-2.5 rounded-full", dark ? "bg-white/15" : "bg-ink/10")} />
          <span className={cn("size-2.5 rounded-full", dark ? "bg-white/15" : "bg-ink/10")} />
        </div>
        <p className={cn("truncate font-mono text-[0.68rem] tracking-tight", dark ? "text-night-muted" : "text-subtle")}>{title}</p>
      </div>
      {children}
    </AnimateOnView>
  );
}

function Kpi({ label, value, delta, tone = "ink", delay = 0 }: { label: string; value: string; delta?: string; tone?: "ink" | "brand" | "ok"; delay?: number }) {
  return (
    <div className="a-rise rounded-xl border border-line bg-paper/50 p-3" style={d(delay)}>
      <p className="text-[0.68rem] text-muted">{label}</p>
      <p
        className={cn(
          "mt-1 text-xl font-semibold tracking-tight tabular-nums",
          tone === "brand" && "text-brand",
          tone === "ok" && "text-ok",
        )}
      >
        <CountUp value={value} />
      </p>
      {delta && <p className="mt-0.5 font-mono text-[0.62rem] text-subtle">{delta}</p>}
    </div>
  );
}

export function AttendancePreview({ className }: { className?: string }) {
  const depts = [
    { name: "Furnace", present: 92, total: 98 },
    { name: "Moulding", present: 81, total: 90 },
    { name: "Cutting", present: 64, total: 72 },
    { name: "Packing", present: 118, total: 126 },
    { name: "Warehouse", present: 37, total: 40 },
  ];
  const punches = [
    { t: "07:58:41", id: "B-1042", shift: "Morning", s: "In" },
    { t: "07:59:03", id: "B-0877", shift: "Morning", s: "In" },
    { t: "08:00:17", id: "B-1310", shift: "12-hour", s: "In" },
    { t: "08:01:12", id: "B-0219", shift: "Night", s: "Out" },
  ];
  return (
    <AppWindow title="hr.attendance · dashboard · day view" className={className}>
      <div className="grid gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold tracking-tight">Attendance · Today</p>
          <div className="flex gap-1.5 font-mono text-[0.62rem]">
            <span className="rounded-md border border-line px-2 py-1 text-muted">Unit 1</span>
            <span className="rounded-md bg-ink px-2 py-1 text-white">Day view</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <Kpi label="Present" value="392" delta="of 426" tone="ok" />
          <Kpi label="Absent" value="21" delay={80} />
          <Kpi label="On leave" value="9" delay={160} />
          <Kpi label="Late" value="4" tone="brand" delay={240} />
        </div>
        <div className="grid gap-4 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="mb-2 text-[0.68rem] text-muted">Present by department</p>
            <ul className="space-y-2">
              {depts.map((dep, i) => (
                <li key={dep.name} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-2 text-[0.72rem]">
                  <span className="text-ink-2">{dep.name}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-ink/5">
                    <span className="block h-full overflow-hidden rounded-full" style={{ width: `${(dep.present / dep.total) * 100}%` }}>
                      <span className="a-grow block h-full rounded-full bg-ink" style={d(300 + i * 90)} />
                    </span>
                  </span>
                  <span className="text-right font-mono tabular-nums text-muted">{dep.present}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="mb-2 text-[0.68rem] text-muted">Device punches (ADMS)</p>
            <ul className="divide-y divide-line rounded-xl border border-line font-mono text-[0.64rem]">
              {punches.map((p, i) => (
                <li key={p.t} className="a-slide a-flash flex items-center justify-between gap-2 px-2.5 py-1.5" style={d(500 + i * 120, 1600 + i * 800)}>
                  <span className="text-subtle">{p.t}</span>
                  <span>{p.id}</span>
                  <span className={p.s === "In" ? "text-ok" : "text-brand"}>{p.s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

export function ProductionPreview({ className }: { className?: string }) {
  const steps = [
    { n: "Batch mixing", out: "Glass batch", qty: "2,400 kg", state: "done" },
    { n: "Melting", out: "Molten glass", qty: "2,180 kg", state: "done" },
    { n: "Moulding", out: "Base product", qty: "6,450 pcs", state: "active" },
    { n: "Annealing", out: "Tempered", qty: "—", state: "next" },
    { n: "Packing", out: "Finished goods", qty: "—", state: "next" },
  ];
  return (
    <AppWindow title="production.tracker · template: tumbler 300ml" className={className}>
      <div className="grid gap-4 p-4 sm:grid-cols-[9rem_1fr] sm:p-5">
        <ul className="hidden space-y-1 text-[0.72rem] sm:block">
          {["Tumbler 300ml", "Jar 500ml", "Bottle 1L", "Bowl set"].map((t, i) => (
            <li key={t} style={d(i * 70)} className={cn("a-slide rounded-lg px-2.5 py-1.5", i === 0 ? "bg-ink text-white" : "text-muted")}>
              {t}
            </li>
          ))}
        </ul>
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li
              key={s.n}
              style={d(150 + i * 110)}
              className={cn(
                "a-slide flex items-center gap-3 rounded-xl border p-2.5 text-[0.74rem]",
                s.state === "active" ? "border-brand/40 bg-brand-50" : "border-line",
              )}
            >
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.62rem]",
                  s.state === "done" && "bg-ink text-white",
                  s.state === "active" && "a-ring bg-brand text-white",
                  s.state === "next" && "border border-line text-subtle",
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{s.n}</span>
                <span className="block truncate text-muted">→ {s.out}</span>
              </span>
              <span className="font-mono tabular-nums text-muted"><CountUp value={s.qty} /></span>
            </li>
          ))}
        </ol>
      </div>
    </AppWindow>
  );
}

export function FleetPreview({ className }: { className?: string }) {
  const rows = [
    { v: "Truck · T-07", due: "Oil change", when: "in 320 km", tone: "brand" },
    { v: "Pickup · P-14", due: "Fitness certificate", when: "in 6 days", tone: "brand" },
    { v: "Covered van · V-03", due: "Tyre change", when: "in 21 days", tone: "ink" },
    { v: "Staff bus · B-02", due: "Tax token", when: "in 34 days", tone: "ink" },
  ];
  return (
    <AppWindow title="fleet.vehicle · reminders" className={className}>
      <div className="grid gap-4 p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2.5">
          <Kpi label="Vehicles" value="104" />
          <Kpi label="Due this week" value="7" tone="brand" delay={80} />
          <Kpi label="Avg km/l" value="6.8" delay={160} />
        </div>
        <ul className="divide-y divide-line rounded-xl border border-line text-[0.74rem]">
          {rows.map((r, i) => (
            <li key={r.v} className="a-slide flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-3 py-2" style={d(320 + i * 110)}>
              <span className="font-medium">{r.v}</span>
              <span className="text-muted">{r.due}</span>
              <span className={cn("font-mono text-[0.66rem]", r.tone === "brand" ? "text-brand" : "text-subtle")}>{r.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </AppWindow>
  );
}

export function PlatformPreview({ className }: { className?: string }) {
  const apps = [
    { n: "Sales", d: "2-step approval" },
    { n: "Purchase", d: "Requests" },
    { n: "Inventory", d: "Multi-UoM" },
    { n: "Production", d: "Tracker" },
    { n: "Attendance", d: "ZKTeco" },
    { n: "Payroll", d: "Shift-based" },
    { n: "Fleet", d: "Reminders" },
    { n: "Changelog", d: "Audit" },
  ];
  return (
    <AppWindow title="erp · home" className={className}>
      <div className="p-4 sm:p-5">
        <div className="grid grid-cols-4 gap-2.5">
          {apps.map((a, i) => (
            <div key={a.n} className="a-pop flex flex-col items-center gap-1.5 rounded-xl p-2 text-center" style={d(i * 70)}>
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl font-mono text-[0.7rem] font-semibold sm:size-12",
                  i % 3 === 0 ? "bg-brand text-white" : i % 3 === 1 ? "bg-ink text-white" : "bg-ink/5 text-ink",
                )}
                aria-hidden
              >
                {a.n.slice(0, 2)}
              </span>
              <span className="text-[0.72rem] font-medium leading-tight">{a.n}</span>
              <span className="hidden text-[0.62rem] leading-tight text-muted sm:block">{a.d}</span>
            </div>
          ))}
        </div>
        <div className="a-rise mt-4 rounded-xl border border-line p-3" style={d(650)}>
          <div className="flex items-center justify-between text-[0.72rem]">
            <span className="font-medium">Purchase request PR/0482</span>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 font-mono text-[0.62rem] text-brand">Manager approval</span>
          </div>
          <ol className="mt-3 grid grid-cols-3 gap-1.5 text-[0.62rem]">
            {["Requester", "Manager", "Purchaser"].map((s, i) => (
              <li key={s} className="flex flex-col gap-1">
                <span className="h-1 overflow-hidden rounded-full bg-ink/10">
                  {i < 2 && <span className={cn("block h-full rounded-full", i === 0 ? "bg-ink" : "a-fill bg-brand")} />}
                </span>
                <span className="text-muted">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AppWindow>
  );
}

export function PhoneMockup({ className }: { className?: string }) {
  return (
    <AnimateOnView className={cn("mx-auto w-fit", className)}>
    <div className="a-float relative mx-auto w-[15.5rem] rounded-[2.6rem] border border-night-line bg-night p-2.5 shadow-[0_40px_90px_-30px_rgb(11_11_12/0.6)]">
      <div className="overflow-hidden rounded-[2.1rem] bg-paper text-ink">
        <div className="flex items-center justify-between px-5 pb-1 pt-3 font-mono text-[0.6rem] text-ink">
          <span>9:41</span>
          <span className="h-4 w-16 rounded-full bg-night" aria-hidden />
          <span>5G</span>
        </div>
        <div className="px-4 pb-4 pt-3">
          <p className="text-[0.65rem] text-muted">Good morning</p>
          <p className="text-base font-semibold tracking-tight">Shift supervisor</p>

          <div className="mt-3 rounded-2xl bg-ink p-3.5 text-white">
            <div className="flex items-center justify-between text-[0.62rem] text-white/60">
              <span>Morning shift</span>
              <span className="font-mono">08:00–16:00</span>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">07:58</p>
            <span className="a-ring mt-3 flex h-9 items-center justify-center rounded-xl bg-brand text-[0.72rem] font-medium">
              Check in
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { k: "Pending POs", v: "3" },
              { k: "Approvals", v: "5" },
            ].map((s) => (
              <div key={s.k} className="a-rise rounded-xl border border-line bg-surface p-2.5" style={d(300)}>
                <p className="text-[0.58rem] text-muted">{s.k}</p>
                <p className="text-lg font-semibold tabular-nums"><CountUp value={s.v} /></p>
              </div>
            ))}
          </div>

          <p className="mb-1.5 mt-3 text-[0.62rem] font-medium text-muted">Notifications</p>
          <ul className="space-y-1.5 text-[0.62rem]">
            <li className="a-slide flex items-center gap-2 rounded-lg bg-surface p-2" style={d(550)}>
              <span className="size-1.5 rounded-full bg-brand" aria-hidden />
              PR/0482 approved by manager
            </li>
            <li className="a-slide flex items-center gap-2 rounded-lg bg-surface p-2" style={d(750)}>
              <span className="size-1.5 rounded-full bg-ok" aria-hidden />
              Sales order SO/1931 confirmed
            </li>
          </ul>

          <div className="mt-4 flex justify-around border-t border-line pt-2.5 text-[0.55rem] text-muted" aria-hidden>
            <span className="text-ink">Home</span>
            <span>Attendance</span>
            <span>Orders</span>
            <span>Profile</span>
          </div>
        </div>
      </div>
    </div>
    </AnimateOnView>
  );
}

export function BrowserPortal({ className }: { className?: string }) {
  return (
    <AppWindow title="portal.company.com/my/inventory" className={className}>
      <div className="grid sm:grid-cols-[10rem_1fr]">
        <aside className="hidden border-r border-line bg-paper/60 p-3 text-[0.72rem] sm:block">
          <p className="mb-2 font-mono text-[0.6rem] uppercase tracking-wider text-subtle">My access</p>
          <ul className="space-y-1">
            {["Inventory", "Production", "Purchase requests", "Transfers"].map((x, i) => (
              <li key={x} style={d(i * 80)} className={cn("a-slide rounded-md px-2 py-1.5", i === 0 ? "bg-ink text-white" : "text-muted")}>
                {x}
              </li>
            ))}
          </ul>
        </aside>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold tracking-tight">Warehouse stock</p>
            <span className="rounded-md border border-line px-2 py-1 font-mono text-[0.6rem] text-muted">Search…</span>
          </div>
          <table className="mt-3 w-full text-left text-[0.7rem]">
            <thead className="text-muted">
              <tr className="border-b border-line">
                <th className="py-1.5 font-normal">Product</th>
                <th className="py-1.5 font-normal">Location</th>
                <th className="py-1.5 text-right font-normal">On hand</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {[
                ["Tumbler 300ml", "WH/Finished", "12,480 pcs"],
                ["Jar 500ml", "WH/Finished", "4,212 pcs"],
                ["Soda ash", "WH/Raw", "18.4 t"],
                ["Cartons 24", "WH/Packing", "960 box"],
              ].map((r, i) => (
                <tr key={r[0]} className="a-rise border-b border-line/70" style={d(250 + i * 110)}>
                  <td className="py-1.5">{r[0]}</td>
                  <td className="py-1.5 text-muted">{r[1]}</td>
                  <td className="py-1.5 text-right font-mono">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppWindow>
  );
}
