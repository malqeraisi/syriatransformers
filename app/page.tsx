import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("ar");

export default function ArabicHomePage() {
  return <HomePage locale="ar" />;
}
