import type { Dictionary, Locale } from "@/lib/content";

export function HowItWorks({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="how-it-works" dir={locale === "en" ? "ltr" : "rtl"} lang={locale === "en" ? "en" : "ar"} className="section relative overflow-hidden bg-bg">
      <div className="shell">
        <div className="mx-auto max-w-measure text-center">
          <h2 className="text-[29px] font-bold leading-[1.2] text-fg lg:text-4xl">{t.how.title}</h2>
          <p className="mt-3 text-base text-muted lg:text-lg">{t.how.subtitle}</p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {t.how.steps.map((step, index) => (
            <li key={step.title} className="card text-center transition duration-normal ease-standard hover:border-green">
              <p className="font-display text-[28px] font-bold leading-none text-red">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-[23px] font-bold leading-snug text-fg lg:text-[28px]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted lg:text-base">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center md:mt-12">
          <a href="#book" className="btn-primary">
            {t.how.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
