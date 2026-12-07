import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export default function NotFound() {
  return (
    <main className="shell flex flex-1 flex-col items-center justify-center bg-white py-24 text-center text-night">
      <BrandLogo variant="footer" />
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">الصفحة غير موجودة</h1>
      <p className="mt-2 text-gray-500" dir="ltr" lang="en">
        Page not found
      </p>
      <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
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
