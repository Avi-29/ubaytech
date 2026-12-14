"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { mainNav, site } from "@/content/site";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const menuId = useId();
  const drawerId = useId();

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || mobileOpen
          ? "border-b border-line bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/75"
          : "border-b border-transparent bg-paper",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-6 md:h-[4.5rem]">
        <Logo priority />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} ref={servicesRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls={menuId}
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "inline-flex h-10 items-center gap-1 rounded-full px-3.5 text-[0.92rem] transition-colors hover:bg-ink/5",
                      isActive("/services") ? "text-ink" : "text-ink/70 hover:text-ink",
                    )}
                  >
                    Services
                    <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", servicesOpen && "rotate-180")} />
                  </button>
                  <div
                    id={menuId}
                    hidden={!servicesOpen}
                    className="absolute left-1/2 top-full w-[min(42rem,90vw)] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-24px_rgb(11_11_12/0.25)]">
                      <ul className="grid grid-cols-2 gap-px bg-line">
                        {services.map((s) => (
                          <li key={s.slug} className="bg-surface">
                            <Link
                              href={`/services/${s.slug}`}
                              className="group flex h-full gap-3 p-4 transition-colors hover:bg-paper"
                            >
                              <span className="font-mono text-xs text-brand">{s.index}</span>
                              <span>
                                <span className="block text-[0.95rem] font-medium text-ink">{s.title}</span>
                                <span className="mt-1 line-clamp-2 block text-[0.82rem] leading-snug text-muted">
                                  {s.highlights.slice(0, 2).join(" · ")}
                                </span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href="/services"
                        className="group flex items-center justify-between bg-ink px-4 py-3 text-sm text-white"
                      >
                        All services and how we work
                        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "inline-flex h-10 items-center rounded-full px-3.5 text-[0.92rem] transition-colors hover:bg-ink/5",
                      isActive(item.href) ? "text-ink" : "text-ink/70 hover:text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group hidden h-10 items-center gap-2 rounded-full bg-ink px-4 text-[0.92rem] font-medium text-white transition-colors hover:bg-brand sm:inline-flex"
          >
            Start a project
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={drawerId}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile drawer: rendered outside <header>, because the header's backdrop-filter
          would otherwise become the containing block for this fixed element. */}
      <div
        id={drawerId}
        hidden={!mobileOpen}
        className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-line bg-paper md:top-[4.5rem] lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x py-6">
          <ul className="divide-y divide-line border-y border-line">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="flex items-center justify-between py-4 text-2xl font-medium tracking-tight text-ink"
                >
                  {item.label}
                  <ArrowRight aria-hidden className="size-5 text-subtle" />
                </Link>
                {item.href === "/services" && (
                  <ul className="grid grid-cols-1 gap-1 pb-4 xs:grid-cols-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-[0.95rem] text-muted hover:bg-ink/5 hover:text-ink"
                        >
                          <span className="font-mono text-xs text-brand">{s.index}</span>
                          {s.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 font-medium text-white"
            >
              Start a project <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href={site.phone.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/15 px-5 font-medium text-ink"
            >
              Call {site.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
