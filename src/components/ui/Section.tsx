import { cn } from "@/lib/cn";

export function Eyebrow({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.16em]",
        dark ? "text-night-muted" : "text-muted",
        className,
      )}
    >
      <span aria-hidden className="inline-block size-1.5 rounded-full bg-brand" />
      {children}
    </p>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2";
  align?: "split" | "stack";
};

export function SectionHeader({ eyebrow, title, lead, dark, className, as: H = "h2", align = "stack" }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "split" ? "grid gap-6 md:grid-cols-12 md:items-end" : "max-w-3xl",
        className,
      )}
    >
      <div className={cn(align === "split" && "md:col-span-7")}>
        {eyebrow && <Eyebrow dark={dark} className="mb-5">{eyebrow}</Eyebrow>}
        <H className={cn("text-h2 font-semibold", dark ? "text-white" : "text-ink")}>{title}</H>
      </div>
      {lead && (
        <p
          className={cn(
            "text-lead",
            dark ? "text-night-muted" : "text-muted",
            align === "split" ? "md:col-span-5 md:pb-1.5" : "mt-5",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

export function Tag({ children, dark, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.72rem] tracking-tight",
        dark ? "border-night-line text-night-muted" : "border-line bg-surface text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Marks illustrative UI so it is never mistaken for a client screenshot. */
export function IllustrativeNote({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <p className={cn("font-mono text-[0.68rem] uppercase tracking-[0.14em]", dark ? "text-night-muted" : "text-subtle", className)}>
      Illustrative interface · sample data
    </p>
  );
}
