"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary, Locale } from "@/lib/content";

const links = [
  { href: "#home", key: "home" },
  { href: "#characters", key: "gallery" },
  { href: "#how-it-works", key: "how" },
  { href: "#contact", key: "contact" },
] as const;

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line transition duration-normal ease-standard ${
        scrolled || open ? "bg-bg/95 backdrop-blur-xl" : "bg-bg/75 backdrop-blur-md"
      }`}
    >
      <nav className="shell flex h-[72px] items-center justify-between gap-3 lg:h-[84px]" aria-label={t.nav.home}>
        <a href="#home" className="flex min-w-0 items-center gap-3" onClick={close}>
          <BrandLogo variant="nav" />
          <span className={`min-w-0 truncate text-sm font-semibold leading-tight text-fg sm:text-base ${locale === "en" ? "font-display uppercase tracking-wide" : ""}`}>
            {t.brand}
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-[15px] font-semibold text-muted transition duration-fast ease-standard hover:text-fg lg:text-base">
              {t.nav[link.key]}
            </a>
          ))}
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <a href="#book" className="btn-primary">
            {t.nav.book}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-sm text-fg hover:bg-surface-soft"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-line bg-elevated px-5 py-4 md:hidden">
          <div className="mx-auto flex w-full max-w-content flex-col gap-1">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={close} className="rounded-sm px-3 py-3 text-base font-semibold text-fg hover:bg-surface-soft">
                {t.nav[link.key]}
              </a>
            ))}
            <a href="#book" onClick={close} className="btn-primary mt-2">
              {t.nav.book}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
