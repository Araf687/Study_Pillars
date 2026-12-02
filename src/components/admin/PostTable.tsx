"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { ExternalLink, ImageIcon, PenSquare, Search, Star, Trash2 } from "lucide-react";
import type { Post } from "@/lib/posts";
import { deletePostAction } from "@/app/admin/actions";

type Row = Omit<Post, "content">;
const fmt = (iso: string) => new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

export function PostTable({ posts }: { posts: Row[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [pending, start] = useTransition();
  const [busyId, setBusyId] = useState<string | null>(null);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter(
      (p) => (filter === "all" || p.status === filter) && (!s || p.title.toLowerCase().includes(s) || p.category.toLowerCase().includes(s)),
    );
  }, [posts, q, filter]);

  function remove(p: Row) {
    if (!confirm(`"${p.title}" পোস্টটি স্থায়ীভাবে মুছে ফেলবেন?`)) return;
    setBusyId(p.id);
    start(async () => {
      const res = await deletePostAction(p.id);
      setBusyId(null);
      if (!res.ok) alert(res.error);
    });
  }

  return (
    <section className="mt-10 rounded-2xl border border-line bg-white">
      <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center">
        <div className="flex rounded-xl bg-surface p-1 text-sm font-semibold">
          {(["all", "published", "draft"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3.5 py-1.5 transition ${filter === f ? "bg-white text-navy-800 shadow-sm" : "text-muted hover:text-navy-800"}`}
            >
              {{ all: "সব", published: "প্রকাশিত", draft: "ড্রাফট" }[f]}
            </button>
          ))}
        </div>
        <label className="relative sm:ml-auto sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="শিরোনাম বা ক্যাটাগরি খুঁজুন…"
            className="w-full rounded-xl border border-line py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10"
          />
        </label>
      </div>

      {rows.length === 0 ? (
        <div className="px-6 py-20 text-center">
          <p className="text-lg font-semibold text-navy-800">{posts.length ? "কিছু পাওয়া যায়নি" : "এখনো কোনো পোস্ট নেই"}</p>
          {!posts.length && (
            <Link href="/admin/posts/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-navy-800 px-5 py-2.5 font-bold text-white">
              <PenSquare className="h-4 w-4" /> প্রথম পোস্ট লিখুন
            </Link>
          )}
        </div>
      ) : (
        <ul className="divide-y divide-line">
          {rows.map((p) => (
            <li key={p.id} className={`flex items-center gap-4 p-4 transition ${busyId === p.id && pending ? "opacity-40" : ""}`}>
              <Link href={`/admin/posts/${p.id}`} className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-surface">
                {p.cover ? (
                  <img src={p.cover} alt="" className="h-full w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                ) : (
                  <span className="grid h-full place-items-center text-muted/50"><ImageIcon className="h-6 w-6" /></span>
                )}
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/admin/posts/${p.id}`} className="line-clamp-1 font-semibold text-navy-800 hover:text-brand-blue-deep">
                  {p.featured && <Star className="mr-1 inline h-4 w-4 fill-brand-amber text-brand-amber" />}
                  {p.title}
                </Link>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.status === "published" ? "bg-brand-green-soft text-brand-green" : "bg-brand-amber-soft text-[#9a6a12]"}`}>
                    {p.status === "published" ? "প্রকাশিত" : "ড্রাফট"}
                  </span>
                  <span>{p.category}</span>
                  <span>আপডেট: {fmt(p.updatedAt)}</span>
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                {p.status === "published" && (
                  <a href={`/blog/${p.slug}`} target="_blank" className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-navy-800" title="ব্লগে দেখুন" aria-label="ব্লগে দেখুন">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link href={`/admin/posts/${p.id}`} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-navy-800" title="এডিট" aria-label="এডিট">
                  <PenSquare className="h-4 w-4" />
                </Link>
                <button onClick={() => remove(p)} className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-brand-red/10 hover:text-brand-red" title="মুছুন" aria-label="মুছুন">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
