import { Calendar, CheckCircle, ChevronDown, ChevronLeft, ChevronRight, PartyPopper } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Dictionary, Locale } from "@/lib/content";

const icons = [Calendar, CheckCircle, PartyPopper];

export function HowItWorks({ locale, t }: { locale: Locale; t: Dictionary }) {
  const NextArrow = locale === "ar" ? ChevronLeft : ChevronRight;

  return (
    <section id="how-it-works" dir={locale === "en" ? "ltr" : "rtl"} lang={locale === "en" ? "en" : "ar"} className="bg-white py-12 sm:py-16 md:py-24">
      <div className="shell">
        <Reveal className="mb-8 text-center sm:mb-12 md:mb-16">
          <h2 className="px-4 text-3xl font-bold text-night sm:text-4xl md:text-5xl">{t.how.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl px-4 text-base text-gray-500 sm:text-lg md:text-xl">{t.how.subtitle}</p>
        </Reveal>
        <ol className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3 lg:gap-12">
          {t.how.steps.map((step, index) => {
            const Icon = icons[index] ?? CheckCircle;
            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.12} className="h-full rounded-xl border-2 border-green bg-white p-6 text-center transition duration-300 hover:border-red-accent hover:shadow-lg hover:shadow-green/20 sm:rounded-2xl sm:p-8">
                  <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green/10 transition duration-300 hover:rotate-[5deg] hover:-translate-y-1 sm:h-24 sm:w-24">
                    <Icon className="h-8 w-8 text-green" aria-hidden="true" />
                    <span className="absolute -end-1 -top-1 flex h-8 min-w-8 items-center justify-center rounded-full border-2 border-white bg-green px-1.5 text-xs font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-night sm:text-2xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">{step.body}</p>
                </Reveal>
                {index < t.how.steps.length - 1 ? (
                  <span className="pointer-events-none mt-2 flex justify-center text-green/30 md:absolute md:inset-y-0 md:-end-7 md:mt-0 md:items-center" aria-hidden="true">
                    <ChevronDown className="h-6 w-6 md:hidden" />
                    <NextArrow className="hidden h-6 w-6 md:block" />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
        <div className="mt-10 text-center sm:mt-12">
          <a href="#book" className="btn-primary">
            {t.how.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
