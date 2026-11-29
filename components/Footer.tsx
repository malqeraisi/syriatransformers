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
    <footer id="contact" className="relative overflow-hidden border-t border-line bg-bg text-fg">
      <div className="shell grid gap-10 py-[52px] md:grid-cols-3 md:py-[68px]">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo variant="nav" />
            <div>
              <p className={`text-lg font-semibold ${locale === "en" ? "font-display uppercase tracking-wide" : ""}`}>{t.brand}</p>
              <SyriaFlag className="mt-1 h-4 w-6" />
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{t.footer.blurb}</p>
          <div className="mt-5">
            <LanguageSwitcher locale={locale} label={t.nav.language} />
          </div>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fg">{t.footer.links}</h2>
          <ul className="mt-4 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-[15px] font-semibold text-muted transition duration-fast hover:text-fg">
                  {t.nav[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fg">{t.footer.contact}</h2>
          <ul className="mt-4 space-y-2 text-[15px] text-muted">
            <li>
              {call ? (
                <a href={call} className="inline-flex flex-wrap items-center gap-x-2 font-semibold hover:text-fg">
                  <span>{t.cta.call}</span>
                  <bdi dir="ltr">{contact.phone}</bdi>
                </a>
              ) : (
                <span>
                  {t.booking.phone}: {t.footer.pending}
                </span>
              )}
            </li>
            <li>
              {whatsapp ? (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex flex-wrap items-center gap-x-2 font-semibold hover:text-fg">
                  <span>{t.cta.whatsapp}</span>
                  <bdi dir="ltr">{contact.whatsapp}</bdi>
                </a>
              ) : (
                <span>
                  {t.cta.whatsapp}: {t.footer.pending}
                </span>
              )}
            </li>
            <li>
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="font-semibold hover:text-fg">
                  {contact.email}
                </a>
              ) : (
                <span>
                  {t.booking.email}: {t.footer.pending}
                </span>
              )}
            </li>
            <li>{t.footer.serviceArea}</li>
            {contact.instagram ? (
              <li>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-fg">
                  Instagram
                </a>
              </li>
            ) : null}
            {contact.tiktok ? (
              <li>
                <a href={contact.tiktok} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-fg">
                  TikTok
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>

      <div className="shell pb-6">
        <div className="flex flex-col gap-2 border-t border-line pt-5 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.brand}. {t.footer.rights}
          </p>
          <p>{t.footer.origin}</p>
        </div>
      </div>
    </footer>
  );
}
