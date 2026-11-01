"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LINKS, NAV_ITEMS } from "@/lib/content";

export default function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // The last section is too short to reach the observer's band, so mark it at the page end.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive("contact");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight whichever section crosses the upper third of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper border-b transition-[border-color,box-shadow] ${
        scrolled || open ? "border-line shadow-[0_1px_12px_-6px_rgb(26_23_20/0.12)]" : "border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto max-w-[1160px] h-16 px-4 sm:px-8 flex items-center justify-between gap-6"
      >
        <a href="#home" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
          <span className="font-display font-bold text-[19px] tracking-[-0.03em] text-ink">
            Vedant Dhoke<span className="text-accent">.</span>
          </span>
          <span className="hidden lg:inline font-mono text-[11px] text-ink-3">AI Engineer</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 h-full">
          {NAV_ITEMS.slice(1).map((item) => (
            <li key={item.id} className="relative h-full flex items-center">
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={`text-[15px] transition-colors ${
                  active === item.id ? "text-ink font-medium" : "text-ink-3 hover:text-ink"
                }`}
              >
                {item.label}
              </a>
              <span
                className={`absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent transition-opacity ${
                  active === item.id ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-accent text-[13.5px] font-medium text-white hover:bg-ink transition-colors"
          >
            Résumé
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center size-10 -mr-2 text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line bg-paper">
          <ul className="mx-auto max-w-[1160px] px-4 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="border-b border-line last:border-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-base ${
                    active === item.id ? "text-ink font-medium" : "text-ink-2"
                  }`}
                >
                  {item.label}
                  {active === item.id && <span className="size-1.5 rounded-full bg-accent" aria-hidden />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
