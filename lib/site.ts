export const contact = {
  phone: process.env.NEXT_PUBLIC_PHONE?.trim() || "+963 0 935 335 008",
  email: process.env.NEXT_PUBLIC_EMAIL?.trim() || "syriatransformers@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.trim() || "+974 7005 7111",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM?.trim() ?? "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK?.trim() ?? "",
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL?.trim() ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000",
};

export function phoneHref(phone: string) {
  const value = phone.replace(/[^\d+]/g, "");
  return value ? `tel:${value}` : "";
}

export function whatsappHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}
