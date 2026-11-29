import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <main className="shell flex flex-1 flex-col items-center justify-center py-24 text-center">
      <BrandLogo variant="nav" />
      <h1 className="mt-6 text-[29px] font-bold text-fg">الصفحة غير موجودة</h1>
      <p className="mt-2 text-muted" dir="ltr" lang="en">
        Page not found
      </p>
      <div className="mt-6 flex gap-4">
        <Link href="/" className="btn-primary">
          الرئيسية
        </Link>
        <Link href="/en" className="btn-secondary" dir="ltr" lang="en">
          Home
        </Link>
      </div>
    </main>
  );
}
