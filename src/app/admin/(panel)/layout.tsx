import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut, PenSquare } from "lucide-react";
import { isAdmin } from "@/lib/auth";
import { logoutAction } from "../actions";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = { title: "অ্যাডমিন | Study Pillars", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  return (
    <div className="min-h-dvh bg-[#f7f6f2]">
      <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2">
            <LogoMark className="h-9 w-auto" />
            <span className="font-display text-[17px] tracking-tight text-navy-800">
              <span className="font-bold">STUDY</span> PILLARS
            </span>
            <span className="rounded-md bg-navy-800 px-1.5 py-0.5 text-[11px] font-semibold text-white">Admin</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 sm:flex">
            <Link href="/admin" className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-navy-800/80 hover:bg-navy-800/5">
              <LayoutDashboard className="h-4 w-4" /> পোস্টসমূহ
            </Link>
            <Link href="/blog" target="_blank" className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-navy-800/80 hover:bg-navy-800/5">
              <ExternalLink className="h-4 w-4" /> ব্লগ দেখুন
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/admin/posts/new" className="flex items-center gap-1.5 rounded-xl bg-brand-red px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-red/25">
              <PenSquare className="h-4 w-4" /> <span className="hidden sm:inline">নতুন পোস্ট</span>
            </Link>
            <form action={logoutAction}>
              <button className="grid h-9 w-9 place-items-center rounded-xl text-muted hover:bg-navy-800/5 hover:text-navy-800" aria-label="লগআউট" title="লগআউট">
                <LogOut className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
