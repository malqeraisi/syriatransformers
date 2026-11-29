import { BrandLogo } from "@/components/BrandLogo";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Motifs } from "@/components/Motifs";
import { SyriaFlag } from "@/components/SyriaFlag";
import type { Dictionary, Locale } from "@/lib/content";
import { contact } from "@/lib/site";

const frames = [
  "start-[4%] top-[16%] z-[1] hidden -rotate-6 sm:block sm:h-52 sm:w-40 md:h-64 md:w-48",
  "end-3 top-[4.75rem] z-[1] h-24 w-[4.5rem] rotate-6 sm:end-[4%] sm:top-[20%] sm:h-52 sm:w-40 md:h-60 md:w-44",
  "start-[2%] top-[42%] z-[1] hidden -rotate-[8deg] md:block md:h-56 md:w-40 lg:h-60 lg:w-44",
  "end-[10%] bottom-[12%] z-[1] hidden rotate-[5deg] sm:block sm:h-48 sm:w-36 md:h-60 md:w-44",
  "start-[14%] bottom-[14%] z-[1] hidden -rotate-3 xl:block xl:h-52 xl:w-40",
];

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const demoExternal = contact.demoUrl.length > 0;

  return (
    <section id="home" className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-bg pt-[72px] lg:min-h-[78vh] lg:pt-[84px]">
      <Motifs />
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-hero)" }} aria-hidden="true" />

      {frames.map((frame, index) => (
        <div key={frame} className={`absolute overflow-hidden rounded-md border border-line bg-surface shadow-card ${frame}`}>
          <ImagePlaceholder label={`HERO IMAGE ${String(index + 1).padStart(2, "0")}`} />
        </div>
      ))}

      <div className="shell relative z-10 flex max-w-3xl flex-col items-center py-16 text-center">
        <BrandLogo variant="hero" />
        <p className="mt-6 inline-flex items-center gap-2 rounded-sm border border-line bg-surface/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          <SyriaFlag className="h-4 w-6" />
          {t.hero.badge}
        </p>
        <h1 dir={locale === "en" ? "ltr" : "rtl"} className={`mt-5 text-[42px] font-bold leading-[1.05] text-fg lg:text-[64px] ${locale === "en" ? "uppercase" : ""}`}>
          {t.hero.titleLead}
          <span className="mt-1 block text-green">{t.hero.titleAccent}</span>
        </h1>
        <p className="mt-5 max-w-measure text-[17px] leading-relaxed text-muted lg:text-xl">{t.hero.subtitle}</p>
        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a href="#book" className="btn-primary">
            {t.hero.book}
          </a>
          <a
            href={demoExternal ? contact.demoUrl : "#characters"}
            {...(demoExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="btn-secondary"
          >
            {t.hero.demo}
          </a>
        </div>
      </div>

      <a href="#characters" aria-label={t.hero.scroll} className="absolute bottom-6 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center text-fg">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
