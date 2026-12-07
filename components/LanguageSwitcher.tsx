"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/content";

export function LanguageSwitcher({
  locale,
  label,
  tone = "light",
}: {
  locale: Locale;
  label: string;
  tone?: "light" | "dark";
}) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const idle = tone === "dark" ? "text-gray-400 transition hover:text-white" : "text-night/70 transition hover:text-green";
  const active =
    tone === "dark"
      ? "text-white underline decoration-green decoration-2 underline-offset-4"
      : "text-green underline decoration-green decoration-2 underline-offset-4";

  return (
    <div className="flex items-center gap-1.5 text-sm font-medium" role="group" aria-label={label}>
      <a href={`/${hash}`} hrefLang="ar" lang="ar" aria-current={locale === "ar" ? "page" : undefined} className={locale === "ar" ? active : idle}>
        العربية
      </a>
      <span aria-hidden="true" className={tone === "dark" ? "text-white/30" : "text-green/40"}>
        |
      </span>
      <a href={`/en${hash}`} hrefLang="en" lang="en" aria-current={locale === "en" ? "page" : undefined} className={locale === "en" ? active : idle}>
        EN
      </a>
    </div>
  );
}
