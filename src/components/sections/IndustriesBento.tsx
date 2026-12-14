import { Briefcase, Check, Factory, GraduationCap, ShoppingCart, Truck, type LucideIcon } from "lucide-react";
import { industries, type Industry } from "@/content/company";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const icons: Record<string, LucideIcon> = {
  Manufacturing: Factory,
  "Logistics & Fleet": Truck,
  "Retail & Distribution": ShoppingCart,
  Education: GraduationCap,
  "Professional Services": Briefcase,
};

function StatusChip({ status, onDark }: { status: Industry["status"]; onDark?: boolean }) {
  const delivered = status === "delivered";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.66rem] uppercase tracking-wider",
        delivered ? (onDark ? "bg-white/10 text-white" : "bg-ink text-white") : "border border-line text-muted",
      )}
    >
      {delivered && <span className="size-1.5 animate-pulse-soft rounded-full bg-ok" aria-hidden />}
      {delivered ? "Delivered" : "Capability"}
    </span>
  );
}

/** Homepage industries: delivered sectors as large feature cards, capability sectors as compact cards. */
export function IndustriesBento() {
  const delivered = industries.filter((i) => i.status === "delivered");
  const capability = industries.filter((i) => i.status === "capability");

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {delivered.map((ind, i) => {
        const Icon = icons[ind.name] ?? Factory;
        const primary = i === 0;
        return (
          <Reveal
            key={ind.name}
            delay={i * 80}
            as="article"
            className={cn(
              "group relative isolate overflow-hidden rounded-[1.75rem] p-7 md:p-9",
              primary ? "bg-night text-white lg:col-span-7" : "bg-gradient-to-br from-brand to-[#b3131b] text-white lg:col-span-5",
            )}
          >
            <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10 opacity-60" />
            {primary && (
              <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-brand/30 blur-[110px] transition-opacity duration-500 group-hover:opacity-80" />
            )}
            <Icon
              aria-hidden
              className="absolute -bottom-8 -right-6 -z-10 size-48 text-white/[0.06] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-105"
              strokeWidth={1.25}
            />

            <div className="flex items-center justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                <Icon aria-hidden className="size-6" />
              </span>
              <StatusChip status={ind.status} onDark />
            </div>
            <h3 className="mt-8 text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] font-semibold tracking-[-0.03em]">{ind.name}</h3>
            <p className={cn("mt-3 max-w-lg", primary ? "text-night-muted" : "text-white/80")}>{ind.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {ind.systems.map((s) => (
                <li
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.82rem] text-white/90 backdrop-blur"
                >
                  <Check aria-hidden className={cn("size-3.5", primary ? "text-brand" : "text-white")} />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        );
      })}

      {capability.map((ind, i) => {
        const Icon = icons[ind.name] ?? Briefcase;
        return (
          <Reveal
            key={ind.name}
            delay={160 + i * 80}
            as="article"
            className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-7 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_30px_60px_-40px_rgb(11_11_12/0.45)] lg:col-span-4"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand to-[#ff7a45] transition-transform duration-500 group-hover:scale-x-100"
            />
            <div className="flex items-center justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon aria-hidden className="size-5" />
              </span>
              <StatusChip status={ind.status} />
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight">{ind.name}</h3>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{ind.body}</p>
            <ul className="mt-5 space-y-1.5 border-t border-line pt-4 font-mono text-[0.74rem] text-ink-2">
              {ind.systems.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-brand" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  );
}
