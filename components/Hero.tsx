"use client";

import { ChevronDown, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Atmosphere } from "@/components/Atmosphere";
import { BrandLogo } from "@/components/BrandLogo";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SyriaFlag } from "@/components/SyriaFlag";
import type { Dictionary, Locale } from "@/lib/content";
import { contact } from "@/lib/site";

const frames = [
  "start-[-16%] top-[7%] z-[1] h-56 w-56 -rotate-6 sm:start-[12%] sm:top-[8%] sm:h-60 sm:w-60 md:h-72 md:w-72 lg:start-[16%] lg:h-80 lg:w-80",
  "end-[-18%] top-[56%] z-[1] h-52 w-52 rotate-6 sm:end-[12%] sm:top-[8%] sm:h-56 sm:w-56 md:h-72 md:w-72 lg:end-[16%] lg:h-80 lg:w-80",
  "start-[-12%] bottom-[3%] z-[1] h-56 w-56 -rotate-6 sm:start-[14%] sm:bottom-1 sm:h-56 sm:w-56 md:h-64 md:w-64 lg:start-[20%] lg:h-72 lg:w-72",
  "end-[12%] bottom-1 z-[1] hidden rotate-6 sm:block sm:end-[14%] sm:h-56 sm:w-56 md:h-64 md:w-64 lg:end-[20%] lg:h-72 lg:w-72",
];

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const demoExternal = contact.demoUrl.length > 0;
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay },
        };

  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center overflow-clip bg-white pt-16 sm:pt-20">
      <Atmosphere />

      {frames.map((frame, index) => (
        <div key={frame} className={`pointer-events-none absolute overflow-hidden border-4 border-white shadow-xl ${frame}`}>
          <ImagePlaceholder label={`HERO IMAGE ${String(index + 1).padStart(2, "0")}`} index={index} />
        </div>
      ))}

      <div className="shell relative z-10 flex flex-col items-center py-12 text-center sm:py-16">
        <motion.p
          {...rise(0)}
          className="inline-flex items-center gap-2 rounded-full border border-green/30 bg-white/60 px-3 py-2 text-xs font-medium text-night shadow-glass backdrop-blur-md sm:px-4 sm:text-sm"
        >
          <SyriaFlag className="h-3 w-5 sm:h-4 sm:w-6" />
          {t.hero.badge}
        </motion.p>
        <motion.div {...rise(0.2)} className="mt-4">
          <BrandLogo variant="hero" />
        </motion.div>
        <motion.h1
          {...rise(0.4)}
          dir={locale === "en" ? "ltr" : "rtl"}
          className="mt-4 text-3xl font-bold leading-tight text-night sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {t.hero.titleLead}
          <span className="text-gradient mt-1 block">{t.hero.titleAccent}</span>
        </motion.h1>
        <motion.p {...rise(0.6)} className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-night/80 sm:text-lg md:text-xl lg:text-2xl">
          {t.hero.subtitle}
        </motion.p>
        <motion.div {...rise(0.8)} className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <a href="#book" className="btn-primary">
            {t.hero.book}
          </a>
          <a
            href={demoExternal ? contact.demoUrl : "#characters"}
            {...(demoExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn-secondary"
          >
            <Play className="me-2 h-4 w-4 text-green" aria-hidden="true" />
            {t.hero.demo}
          </a>
        </motion.div>
      </div>

      <a
        href="#characters"
        aria-label={t.hero.scroll}
        className="absolute bottom-8 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 items-center justify-center text-green md:flex"
      >
        <ChevronDown className="h-6 w-6 animate-scroll-cue motion-reduce:animate-none" aria-hidden="true" />
      </a>
    </section>
  );
}
