import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { LogoMark } from "@/components/Logo";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "অ্যাডমিন লগইন | Study Pillars", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-navy-900 text-white lg:block">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <span className="font-display text-xl tracking-tight">
            <span className="font-bold">STUDY</span> PILLARS <span className="ml-2 rounded-md bg-white/10 px-2 py-0.5 text-xs">Admin</span>
          </span>
          <div>
            <LogoMark className="h-28 w-auto" animated />
            <p className="mt-8 max-w-md text-4xl font-bold leading-snug">
              লেখো, শেখাও, <span className="text-brand-amber">অনুপ্রাণিত করো।</span>
            </p>
            <p className="mt-4 max-w-md text-white/60">ব্লগ পোস্ট লিখুন, Google Drive থেকে ছবি ও ভিডিও যোগ করুন — সব এক জায়গায়।</p>
          </div>
          <div className="brand-stripe w-40 rounded-full" />
        </div>
      </section>

      <section className="grid place-items-center bg-surface px-6 py-16">
        <div className="w-full max-w-sm">
          <LogoMark className="h-14 w-auto lg:hidden" />
          <h1 className="mt-6 text-3xl font-bold text-navy-800">স্বাগতম 👋</h1>
          <p className="mt-2 text-muted">অ্যাডমিন প্যানেলে ঢুকতে পাসওয়ার্ড দিন।</p>
          {adminConfigured() ? (
            <LoginForm />
          ) : (
            <p className="mt-8 rounded-xl border border-brand-red/30 bg-brand-red/5 p-4 text-sm text-brand-red">
              ADMIN_PASSWORD সেট করা নেই। প্রজেক্টের <code>.env.local</code> ফাইলে <code>ADMIN_PASSWORD=...</code> যোগ করে সার্ভার রিস্টার্ট দিন।
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
