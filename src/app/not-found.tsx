import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { LanguageText } from "@/components/LanguageProvider";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="bg-dots grid min-h-dvh place-items-center bg-surface px-6 text-center">
      <div>
        <LogoMark className="mx-auto h-20 w-auto" animated />
        <p className="mt-6 font-display text-7xl font-bold text-navy-800">404</p>
        <h1 className="mt-2 text-2xl font-bold text-navy-800"><LanguageText text="এই পাতাটি খুঁজে পাওয়া যায়নি" /></h1>
        <p className="mt-2 text-muted"><LanguageText text="লিংকটি ভুল হতে পারে, অথবা পাতাটি সরিয়ে ফেলা হয়েছে।" /></p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-xl bg-navy-800 px-6 py-3 font-bold text-white"><LanguageText text="হোমপেজে যাও" /></Link>
          <Link href="/blog" className="rounded-xl border border-line bg-white px-6 py-3 font-bold text-navy-800"><LanguageText text="ব্লগ পড়ো" /></Link>
        </div>
      </div>
    </main>
  );
}
