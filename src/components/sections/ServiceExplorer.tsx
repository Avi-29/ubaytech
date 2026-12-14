"use client";

import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type ExplorerItem = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
};

const AUTOPLAY_MS = 7000;
const AUTOPLAY_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** True on desktop when motion is allowed. Server snapshot: false (no autoplay). */
function useAutoplayAllowed() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(AUTOPLAY_QUERY);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(AUTOPLAY_QUERY).matches,
    () => false,
  );
}

/**
 * Interactive service overview on a dark stage.
 * Desktop: tabs auto-advance with a progress bar; hovering, focusing or
 * scrolling away pauses it. Mobile: the selected item expands inline.
 */
export function ServiceExplorer({ items, visuals }: { items: ExplorerItem[]; visuals: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);
  const allowed = useAutoplayAllowed();
  const base = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  /** Where the tapped tab sat before the accordion re-laid out (mobile). */
  const anchorRef = useRef<{ i: number; top: number } | null>(null);

  // Collapsing an open item above the tapped one shrinks the page, which would
  // throw the reader down the list. Keep the tapped tab where it was, and below
  // the sticky header.
  useLayoutEffect(() => {
    const a = anchorRef.current;
    anchorRef.current = null;
    const el = a && tabsRef.current[a.i];
    if (!a || !el) return;
    const top = el.getBoundingClientRect().top;
    const target = Math.max(a.top, 88);
    const delta = top - target;
    if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" });
  }, [active]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoplay = allowed && !touched;
  const paused = hovering || focused || !inView;

  const select = (i: number, byUser = true) => {
    setActive(i);
    if (byUser) setTouched(true);
  };

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % items.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else return;
    e.preventDefault();
    select(next);
    tabsRef.current[next]?.focus();
  };

  const item = items[active];

  return (
    <div
      ref={rootRef}
      className="grid gap-10 lg:grid-cols-12 lg:gap-12"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <div role="tablist" aria-orientation="vertical" aria-label="Services" className="space-y-2 lg:col-span-5">
        {items.map((s, i) => {
          const on = i === active;
          return (
            <div
              key={s.slug}
              className={cn(
                "relative overflow-hidden rounded-2xl border transition-colors duration-300",
                on ? "border-white/15 bg-white/[0.06]" : "border-transparent hover:bg-white/[0.03]",
              )}
            >
              <button
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                id={`${base}-tab-${i}`}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls={`${base}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={(e) => {
                  anchorRef.current = { i, top: e.currentTarget.getBoundingClientRect().top };
                  select(i);
                }}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-xl font-mono text-[0.72rem] transition-colors",
                    on ? "bg-brand text-white" : "bg-white/5 text-night-muted group-hover:text-white",
                  )}
                >
                  {s.index}
                </span>
                <span
                  className={cn(
                    "flex-1 text-[1.15rem] font-medium tracking-[-0.02em] transition-colors sm:text-[1.3rem]",
                    on ? "text-white" : "text-white/50 group-hover:text-white/85",
                  )}
                >
                  {s.title}
                </span>
                <ArrowRight
                  aria-hidden
                  className={cn("size-4 shrink-0 transition-all", on ? "translate-x-0 text-brand opacity-100" : "-translate-x-2 opacity-0")}
                />
              </button>

              {/* Desktop: summary under the active tab */}
              {on && <p className="hidden px-5 pb-5 pl-[4.25rem] text-[0.92rem] leading-relaxed text-night-muted lg:block">{s.summary}</p>}

              {/* Autoplay progress */}
              {on && autoplay && (
                <span aria-hidden className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-white/5 lg:block">
                  <span
                    key={`${active}-${touched}`}
                    className="block h-full origin-left bg-gradient-to-r from-brand to-[#ff7a45]"
                    style={{
                      animation: `svc-progress ${AUTOPLAY_MS}ms linear forwards`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    onAnimationEnd={() => select((active + 1) % items.length, false)}
                  />
                </span>
              )}

              {/* Mobile inline detail */}
              {on && (
                <div className="px-5 pb-6 lg:hidden">
                  <p className="text-night-muted">{s.summary}</p>
                  <ul className="mt-4 grid gap-2 text-[0.92rem] text-white/85">
                    {s.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-brand" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-white">
                    <span className="link-u">Explore {s.title}</span>
                    <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div id={`${base}-panel`} role="tabpanel" aria-labelledby={`${base}-tab-${active}`} className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-28">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-night-line bg-night-2 p-8">
            <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
            <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-brand/25 blur-[100px]" />
            <div aria-hidden className="absolute -bottom-32 -left-16 size-72 rounded-full bg-[#ff7a45]/10 blur-[100px]" />
            <div key={active} className="relative flex min-h-[24rem] items-center animate-[fade-in_0.5s_ease]">
              <div className="w-full">{visuals[active]}</div>
            </div>
          </div>
          <div className="mt-6 flex items-start justify-between gap-6">
            <ul className="flex flex-wrap gap-2">
              {item.highlights.map((h) => (
                <li key={h} className="inline-flex items-center gap-1.5 rounded-full border border-night-line bg-white/[0.03] px-3 py-1.5 text-[0.82rem] text-white/75">
                  <Check aria-hidden className="size-3.5 text-brand" />
                  {h}
                </li>
              ))}
            </ul>
            <Link
              href={`/services/${item.slug}`}
              className="group inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 text-[0.92rem] font-medium text-white shadow-[0_12px_30px_-12px_rgb(225_35_43/0.8)] transition-colors hover:bg-brand-600"
            >
              View service
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
