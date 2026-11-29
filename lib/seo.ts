import type { Metadata } from "next";
import { getDictionary, type Locale } from "./content";

export function pageMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const path = locale === "en" ? "/en" : "/";

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: path,
      languages: {
        ar: "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: path,
      siteName: "Syria Transformers",
      locale: locale === "ar" ? "ar_SY" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
  };
}
