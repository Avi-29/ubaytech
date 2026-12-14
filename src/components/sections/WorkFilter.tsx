"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Client-side category filter. Server-rendered cards are passed in with their
 * categories; filtering only toggles visibility, so all content stays crawlable.
 */
export function WorkFilter({
  categories,
  items,
}: {
  categories: string[];
  items: { key: string; categories: string[]; node: React.ReactNode }[];
}) {
  const [active, setActive] = useState<string>("All");
  const all = ["All", ...categories];
  const count = (c: string) => (c === "All" ? items.length : items.filter((i) => i.categories.includes(c)).length);
  const visible = items.filter((i) => active === "All" || i.categories.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter case studies by category" className="-mx-1 flex flex-wrap gap-2">
        {all.map((c) => {
          const n = count(c);
          if (n === 0) return null;
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-[0.88rem] transition-colors",
                on ? "border-ink bg-ink text-white" : "border-line bg-surface text-ink-2 hover:border-ink/40",
              )}
            >
              {c}
              <span className={cn("font-mono text-[0.7rem]", on ? "text-white/60" : "text-subtle")}>{n}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} case {visible.length === 1 ? "study" : "studies"}
      </p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((i) => (
          <li key={i.key} className="min-w-0 animate-[fade-in_0.4s_ease]">
            {i.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
