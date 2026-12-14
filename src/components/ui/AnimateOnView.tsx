"use client";

import { useEffect, useRef } from "react";

/**
 * Plays CSS entrance animations (classes .a-rise, .a-grow, .a-pop…) on its
 * descendants once it scrolls into view. Content is visible without JS or with
 * reduced motion; the hidden start state is applied in CSS only when animating.
 */
export function AnimateOnView({
  children,
  className,
  threshold = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.anim = "play";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.anim = "play";
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <div ref={ref} data-anim="idle" className={className}>
      {children}
    </div>
  );
}
