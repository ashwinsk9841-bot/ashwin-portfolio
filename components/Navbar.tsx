"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.15, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen
            ? "border-b border-white/[0.07] bg-canvas/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="section-shell flex h-[4.75rem] items-center justify-between"
        >
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-2.5"
            aria-label="Ashwin — back to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 font-display text-lg leading-none text-accent transition group-hover:bg-accent group-hover:text-canvas">
              A
            </span>
            <span className="text-[13px] font-semibold tracking-[0.3em] text-cream">
              ASHWIN<span className="text-accent">.</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive ? "text-cream" : "text-muted hover:text-cream"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-accent/40 bg-accent/[0.06] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream transition duration-300 hover:border-accent hover:bg-accent hover:text-canvas sm:inline-flex"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-cream transition hover:border-accent/40 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 bg-canvas/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="section-shell flex h-full flex-col justify-center gap-1 pt-16">
          {navItems.map((item, index) => {
            const isActive = active === item.href.slice(1);

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{ transitionDelay: mobileOpen ? `${index * 40}ms` : "0ms" }}
                className={`flex items-baseline justify-between border-b border-white/[0.06] py-4 font-display text-[2rem] transition-all duration-500 ${
                  mobileOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                } ${isActive ? "text-accent" : "text-cream"}`}
              >
                {item.label}
                <span className="text-[10px] font-sans tracking-[0.24em] text-white/25">
                  0{index + 1}
                </span>
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-accent mt-8 w-full"
          >
            Let&apos;s Connect
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}
