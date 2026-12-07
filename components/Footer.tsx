import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SyriaFlag } from "@/components/SyriaFlag";
import type { Dictionary, Locale } from "@/lib/content";
import { phoneHref, whatsappHref } from "@/lib/site";

type Contact = {
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
};

const links = [
  { href: "#home", key: "home" },
  { href: "#characters", key: "gallery" },
  { href: "#how-it-works", key: "how" },
  { href: "#book", key: "book" },
  { href: "#contact", key: "contact" },
] as const;

export function Footer({ locale, t, contact }: { locale: Locale; t: Dictionary; contact: Contact }) {
  const call = phoneHref(contact.phone);
  const whatsapp = whatsappHref(contact.whatsapp);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative overflow-hidden bg-night text-white">
      <div className="pointer-events-none absolute -start-20 -top-20 h-96 w-96 rounded-full bg-green/5 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -end-16 h-96 w-96 rounded-full bg-green/5 blur-3xl" aria-hidden="true" />

      <div className="shell relative grid gap-10 py-12 sm:grid-cols-2 sm:py-14 md:py-16 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo variant="footer" />
            <div>
              <p className={`text-lg font-bold uppercase tracking-tight ${locale === "ar" ? "normal-case" : ""}`}>{t.brand}</p>
              <SyriaFlag className="mt-1 h-4 w-6" />
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">{t.footer.blurb}</p>
          <div className="mt-5">
            <LanguageSwitcher locale={locale} label={t.nav.language} tone="dark" />
          </div>
          {contact.instagram || contact.tiktok ? (
            <div className="mt-5 flex gap-3">
              {contact.instagram ? (
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-sm font-bold hover:bg-[#E1306C]/25">
                  IG
                </a>
              ) : null}
              {contact.tiktok ? (
                <a href={contact.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 hover:bg-white/25">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                    <path d="M14 3h2.2a5.2 5.2 0 0 0 3.8 3.7V9a7.3 7.3 0 0 1-3.8-1.1v6.7A6.6 6.6 0 1 1 9.6 8.1v2.3a4.3 4.3 0 1 0 3.2 4.2V3z" />
                  </svg>
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em]">{t.footer.links}</h3>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="group inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white">
                  <span className="h-1 w-1 rounded-full bg-green opacity-0 transition group-hover:opacity-100" />
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.12em]">{t.footer.contact}</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" aria-hidden="true" />
              {call ? (
                <a href={call} className="hover:text-white">
                  <span className="block text-white">{t.cta.call}</span>
                  <bdi dir="ltr">{contact.phone}</bdi>
                </a>
              ) : (
                <span>
                  {t.booking.phone}: {t.footer.pending}
                </span>
              )}
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" aria-hidden="true" />
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  <span className="block text-white">{t.cta.whatsapp}</span>
                  <bdi dir="ltr">{contact.whatsapp}</bdi>
                </a>
              ) : (
                <span>
                  {t.cta.whatsapp}: {t.footer.pending}
                </span>
              )}
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" aria-hidden="true" />
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  <span className="block text-white">{t.booking.email}</span>
                  <bdi dir="ltr">{contact.email}</bdi>
                </a>
              ) : (
                <span>
                  {t.booking.email}: {t.footer.pending}
                </span>
              )}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" aria-hidden="true" />
              <span>{t.footer.serviceArea}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell relative">
        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-xs text-gray-400 sm:text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {t.brand}. {t.footer.rights}
          </p>
          <p>{t.footer.origin}</p>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-green via-white to-red-accent" />
    </footer>
  );
}
