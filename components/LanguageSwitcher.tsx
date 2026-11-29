"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/content";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const idle = "text-muted transition duration-fast hover:text-fg";
  const active = "text-fg underline decoration-green decoration-2 underline-offset-4";

  return (
    <div className="flex items-center gap-1.5 text-[15px] font-semibold" role="group" aria-label={label}>
      <a
        href={`/${hash}`}
        hrefLang="ar"
        lang="ar"
        aria-current={locale === "ar" ? "page" : undefined}
        className={locale === "ar" ? active : idle}
      >
        العربية
      </a>
      <span aria-hidden="true" className="text-line">
        |
      </span>
      <a
        href={`/en${hash}`}
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "page" : undefined}
        className={locale === "en" ? active : idle}
      >
        EN
      </a>
    </div>
  );
}
