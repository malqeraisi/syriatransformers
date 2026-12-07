import type { Metadata, Viewport } from "next";
import { Inter, Tajawal } from "next/font/google";
import { headers } from "next/headers";
import { DocumentLocale } from "@/components/DocumentLocale";
import { contact } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(contact.siteUrl),
  applicationName: "Syria Transformers",
  title: "سوريا ترانسفورمرز | ترفيه حي",
  description:
    "ترفيه بالشخصيات الحية لأعياد الميلاد، والفعاليات المدرسية، والفعاليات الخاصة في أنحاء سوريا.",
};

export const viewport: Viewport = {
  themeColor: "#007A3D",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const locale = headerList.get("x-locale") === "en" ? "en" : "ar";
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className="scroll-smooth motion-reduce:scroll-auto">
      <body className={`${inter.variable} ${tajawal.variable} ${locale === "en" ? "font-latin" : "font-sans"} flex min-h-screen flex-col bg-white text-night`}>
        <DocumentLocale locale={locale} />
        {children}
      </body>
    </html>
  );
}
