import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "dark" | "outline" | "outline-dark" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-600",
  dark: "bg-ink text-white hover:bg-ink-2",
  outline: "border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]",
  "outline-dark": "border border-white/20 text-white hover:border-white/50 hover:bg-white/5",
  ghost: "text-ink hover:bg-ink/5",
};

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium tracking-[-0.01em] transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "primary", className, arrow = true, external }: ButtonLinkProps) {
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  const Icon = isExternal ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      {arrow && (
        <Icon
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (isExternal) {
    return (
      <a href={href} className={cn(base, variants[variant], className)}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {content}
    </Link>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 font-medium", className)}>
      <span className="link-u">{children}</span>
      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
    </Link>
  );
}
