import { Sparkles } from "lucide-react";
import type { Dictionary, Locale } from "@/lib/content";
import { contact, phoneHref, whatsappHref } from "@/lib/site";

const dots = Array.from({ length: 40 }, (_, index) => ({
  left: `${(index * 29) % 100}%`,
  top: `${(index * 47) % 100}%`,
  delay: `${(index % 6) * 0.4}s`,
}));

export function CallToAction({ locale, t }: { locale: Locale; t: Dictionary }) {
  const call = phoneHref(contact.phone);
  const whatsapp = whatsappHref(contact.whatsapp);

  return (
    <section
      dir={locale === "en" ? "ltr" : "rtl"}
      lang={locale === "en" ? "en" : "ar"}
      className="relative overflow-hidden py-16 text-white sm:py-24 md:py-32"
      style={{ backgroundImage: "linear-gradient(135deg, #007A3D 0%, #000000 100%)" }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        aria-hidden="true"
      />
      {dots.map((dot) => (
        <span
          key={`${dot.left}-${dot.top}`}
          className="pointer-events-none absolute h-1 w-1 animate-drift rounded-full bg-white/70 motion-reduce:animate-none"
          style={{ left: dot.left, top: dot.top, animationDelay: dot.delay }}
          aria-hidden="true"
        />
      ))}
      <div className="pointer-events-none absolute start-[8%] top-[18%] hidden h-28 w-28 animate-spin-slow rounded-3xl border border-white/30 motion-reduce:animate-none md:block" aria-hidden="true" />
      <div
        className="pointer-events-none absolute bottom-[16%] end-[10%] hidden h-24 w-24 animate-spin-slow border border-white/25 motion-reduce:animate-none md:block"
        style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }}
        aria-hidden="true"
      />

      <div className="shell relative z-10 max-w-5xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm sm:px-4 sm:text-sm">
          <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" aria-hidden="true" />
          {t.cta.badge}
        </p>
        <h2 className="mt-6 px-4 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
          {t.cta.titleLead}
          <span className="mt-1 block">{t.cta.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-3xl px-4 text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">{t.cta.body}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a href={call || "#book"} className="btn-invert">
            {t.cta.call}
          </a>
          <a href={whatsapp || "#book"} {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-whatsapp">
            {t.cta.whatsapp}
          </a>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {t.cta.features.map((feature) => (
            <li key={feature} className="flex min-h-[56px] items-center justify-center rounded-xl border border-white/20 bg-white/10 px-4 text-sm font-medium text-white backdrop-blur-sm">
              {feature}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-white/80 sm:text-base">{t.cta.shield}</p>
      </div>
    </section>
  );
}
