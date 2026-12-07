"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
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
      if (event.key !== "Escape" || !open) return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  const close = () => setOpen(false);

  const follow = (href: string) => {
    close();
    const id = href.replace("#", "");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open ? "border-b border-green/15 bg-white/85 backdrop-blur-2xl" : "bg-transparent"
      }`}
    >
      <nav className="shell flex h-16 items-center justify-between gap-3 sm:h-20" aria-label={t.nav.home}>
        <a href="#home" className="flex min-w-0 items-center gap-2" onClick={close}>
          <BrandLogo variant="nav" />
          <span
            className={`max-w-[7.5rem] text-sm font-bold uppercase leading-tight tracking-tight text-night sm:max-w-none sm:truncate sm:text-base ${
              locale === "ar" ? "normal-case" : ""
            }`}
          >
            {t.brand}
          </span>
        </a>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="group relative text-sm font-medium text-night transition hover:text-green lg:text-base">
              {t.nav[link.key]}
              <span className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-green transition duration-300 group-hover:scale-x-100 rtl:origin-right" />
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
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-night hover:bg-green/5"
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-green/20 bg-white px-4 py-4 md:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => follow(link.href)}
                className="rounded-lg px-4 py-3 text-base font-medium text-night hover:bg-green/5 hover:text-green"
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a href="#book" onClick={() => follow("#book")} className="btn-primary mt-2">
              {t.nav.book}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
