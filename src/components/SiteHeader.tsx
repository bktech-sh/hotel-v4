"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#story", label: "The Villa" },
  { href: "#villas", label: "Suites" },
  { href: "#experiences", label: "Experiences" },
  { href: "#gallery", label: "Gallery" },
  { href: "#location", label: "Location" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft py-2.5" : "bg-transparent py-4"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className={`font-display text-xl font-semibold tracking-tight transition-colors ${
            scrolled ? "text-ocean-deep" : "text-white"
          }`}
        >
          Selaras<span className="text-amber-soft"> Cliff</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-amber-soft ${
                  scrolled ? "text-muted-foreground" : "text-white/90"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#book"
            className={`hidden cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 sm:inline-block ${
              scrolled
                ? "bg-ocean text-white hover:bg-ocean-deep"
                : "glass text-white hover:bg-white/25"
            }`}
          >
            Reserve
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors md:hidden ${
              scrolled ? "text-ocean-deep hover:bg-foam" : "text-white hover:bg-white/15"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="glass mx-4 mt-2 rounded-3xl p-5 shadow-float md:hidden">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-ocean-deep transition-colors hover:bg-white/60"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="block cursor-pointer rounded-xl bg-amber px-4 py-3 text-center text-base font-semibold text-white"
              >
                Reserve your dates
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
