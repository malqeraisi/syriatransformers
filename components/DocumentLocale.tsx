"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/content";

export function DocumentLocale({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale === "en" ? "en" : "ar";
    document.documentElement.dir = locale === "en" ? "ltr" : "rtl";
  }, [locale]);

  return null;
}
