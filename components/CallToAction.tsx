import type { Dictionary, Locale } from "@/lib/content";
import { contact, phoneHref, whatsappHref } from "@/lib/site";

export function CallToAction({ locale, t }: { locale: Locale; t: Dictionary }) {
  const call = phoneHref(contact.phone);
  const whatsapp = whatsappHref(contact.whatsapp);

  return (
    <section dir={locale === "en" ? "ltr" : "rtl"} lang={locale === "en" ? "en" : "ar"} className="section relative overflow-hidden bg-surface">
      <div className="shell max-w-5xl text-center">
        <p className="inline-flex items-center rounded-sm border border-line bg-elevated px-4 py-2 text-sm font-semibold text-muted">
          {t.cta.badge}
        </p>
        <h2 className="mt-6 text-[29px] font-bold leading-[1.2] text-fg lg:text-4xl">
          {t.cta.titleLead}
          <span className="mt-1 block text-green">{t.cta.titleAccent}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-measure text-base leading-relaxed text-muted lg:text-xl">{t.cta.body}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a href={call || "#book"} className="btn-primary">
            {t.cta.call}
          </a>
          <a href={whatsapp || "#book"} {...(whatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="btn-secondary">
            {t.cta.whatsapp}
          </a>
        </div>
        <ul className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          {t.cta.features.map((feature) => (
            <li key={feature} className="rounded-sm border border-line bg-elevated px-4 py-2 text-sm font-medium text-fg">
              {feature}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted lg:text-base">{t.cta.shield}</p>
      </div>
    </section>
  );
}
