import { BookingForm } from "@/components/BookingForm";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { getDictionary, type Locale } from "@/lib/content";
import { contact } from "@/lib/site";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const sharedContact = {
    phone: contact.phone,
    email: contact.email,
    whatsapp: contact.whatsapp,
    instagram: contact.instagram,
    tiktok: contact.tiktok,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    name: t.brand,
    description: t.meta.description,
    areaServed: locale === "ar" ? "سوريا" : "Syria",
    url: locale === "en" ? `${contact.siteUrl}/en` : contact.siteUrl,
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-green focus:bg-white focus:px-6 focus:py-3 focus:font-medium focus:text-night"
      >
        {t.skip}
      </a>
      <Header locale={locale} t={t} />
      <main id="main-content" tabIndex={-1} className="flex-1 bg-white text-night outline-none">
        <Hero locale={locale} t={t} />
        <Gallery t={t} />
        <HowItWorks locale={locale} t={t} />
        <BookingForm locale={locale} t={t} />
        <CallToAction locale={locale} t={t} />
      </main>
      <Footer locale={locale} t={t} contact={sharedContact} />
    </>
  );
}
