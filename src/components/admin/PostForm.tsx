"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { ArrowLeft, CheckCircle2, ExternalLink, ImageIcon, Loader2, Send, Save, Star, X } from "lucide-react";
import type { Post, PostInput } from "@/lib/posts";
import { savePostAction } from "@/app/admin/actions";
import { toImageUrl } from "@/lib/media";
import { Editor } from "./Editor";

const field = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-navy-800 outline-none transition focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10";

export function PostForm({ post, categories }: { post: Post | null; categories: string[] }) {
  const router = useRouter();
  const [id, setId] = useState(post?.id ?? null);
  const [data, setData] = useState<PostInput>({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    cover: post?.cover ?? "",
    category: post?.category ?? categories[0],
    tags: post?.tags ?? [],
    author: post?.author ?? "Study Pillars",
    status: post?.status ?? "draft",
    featured: post?.featured ?? false,
    content: post?.content ?? "",
  });
  const [coverInput, setCoverInput] = useState(post?.cover ?? "");
  const [tagDraft, setTagDraft] = useState("");
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const [savedSlug, setSavedSlug] = useState(post?.status === "published" ? post.slug : null);
  const [pending, start] = useTransition();

  const set = <K extends keyof PostInput>(k: K, v: PostInput[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setDirty(true);
  };

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  function save(status: PostInput["status"]) {
    start(async () => {
      const res = await savePostAction(id, { ...data, status });
      if (!res.ok) return setToast({ ok: false, msg: res.error });
      setData((d) => ({ ...d, status, slug: res.slug }));
      setDirty(false);
      setSavedSlug(status === "published" ? res.slug : null);
      setToast({ ok: true, msg: status === "published" ? "পোস্ট প্রকাশিত হয়েছে 🎉" : "ড্রাফট সেভ হয়েছে" });
      if (!id) {
        setId(res.id);
        window.history.replaceState(null, "", `/admin/posts/${res.id}`);
      } else router.refresh();
    });
  }

  // Ctrl+S = সেভ
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        save(data.status);
      }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  function addTag() {
    const t = tagDraft.trim().replace(/^#/, "");
    if (t && !data.tags.includes(t)) set("tags", [...data.tags, t]);
    setTagDraft("");
  }

  const coverSrc = toImageUrl(coverInput);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/admin" className="flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-navy-800">
          <ArrowLeft className="h-4 w-4" /> সব পোস্ট
        </Link>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${data.status === "published" ? "bg-brand-green-soft text-brand-green" : "bg-brand-amber-soft text-[#9a6a12]"}`}>
          {data.status === "published" ? "প্রকাশিত" : "ড্রাফট"}
        </span>
        {dirty && <span className="text-xs text-muted">• সেভ করা হয়নি</span>}
        <div className="ml-auto flex items-center gap-2">
          {savedSlug && (
            <a href={`/blog/${savedSlug}`} target="_blank" className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-navy-800 hover:bg-white">
              <ExternalLink className="h-4 w-4" /> দেখুন
            </a>
          )}
          <button
            type="button"
            disabled={pending}
            onClick={() => save("draft")}
            className="flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2 text-sm font-semibold text-navy-800 hover:border-navy-800/30 disabled:opacity-50"
          >
            <Save className="h-4 w-4" /> {data.status === "published" ? "ড্রাফটে ফেরান" : "ড্রাফট সেভ"}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => save("published")}
            className="flex items-center gap-1.5 rounded-xl bg-brand-green px-5 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-green/25 disabled:opacity-50"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {data.status === "published" ? "আপডেট করুন" : "প্রকাশ করুন"}
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* ── লেখা ── */}
        <div className="min-w-0">
          <textarea
            value={data.title}
            onChange={(e) => set("title", e.target.value.replace(/\n/g, ""))}
            placeholder="পোস্টের শিরোনাম…"
            rows={1}
            className="field-sizing-content w-full resize-none bg-transparent text-3xl font-bold leading-snug text-navy-800 outline-none placeholder:text-navy-800/25 sm:text-4xl"
          />
          <textarea
            value={data.excerpt}
            onChange={(e) => set("excerpt", e.target.value)}
            placeholder="ছোট সারাংশ (ব্লগ লিস্টে ও শেয়ার করলে দেখাবে) — খালি রাখলে লেখার শুরু থেকে নেওয়া হবে"
            rows={2}
            maxLength={240}
            className="field-sizing-content mt-2 w-full resize-none bg-transparent text-lg leading-relaxed text-muted outline-none placeholder:text-muted/50"
          />
          <div className="mt-4">
            <Editor value={data.content} onChange={(html) => set("content", html)} />
          </div>
        </div>

        {/* ── সেটিংস ── */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Panel title="কভার ছবি">
            <div className="aspect-[16/10] overflow-hidden rounded-xl border border-dashed border-line bg-surface">
              {coverSrc ? (
                <img src={coverSrc} alt="" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <span className="grid h-full place-items-center text-center text-xs text-muted">
                  <span><ImageIcon className="mx-auto mb-1 h-7 w-7 opacity-40" />Google Drive লিংক দিন</span>
                </span>
              )}
            </div>
            <input
              value={coverInput}
              onChange={(e) => {
                setCoverInput(e.target.value);
                set("cover", toImageUrl(e.target.value));
              }}
              placeholder="https://drive.google.com/file/d/…"
              className={`${field} mt-3`}
            />
          </Panel>

          <Panel title="ক্যাটাগরি ও ট্যাগ">
            <input list="cat-list" value={data.category} onChange={(e) => set("category", e.target.value)} className={field} />
            <datalist id="cat-list">
              {categories.map((c) => <option key={c} value={c} />)}
            </datalist>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {data.tags.map((t) => (
                <span key={t} className="flex items-center gap-1 rounded-full bg-brand-sky-soft py-0.5 pl-2.5 pr-1 text-xs font-medium text-brand-blue-deep">
                  #{t}
                  <button type="button" onClick={() => set("tags", data.tags.filter((x) => x !== t))} className="grid h-4 w-4 place-items-center rounded-full hover:bg-brand-blue/20" aria-label={`${t} সরান`}>
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <input
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  addTag();
                }
              }}
              onBlur={addTag}
              placeholder="ট্যাগ লিখে Enter চাপুন"
              className={`${field} mt-2`}
            />
          </Panel>

          <Panel title="অন্যান্য">
            <label className="block text-xs font-semibold text-muted">
              লেখক
              <input value={data.author} onChange={(e) => set("author", e.target.value)} className={`${field} mt-1`} />
            </label>
            <label className="mt-3 block text-xs font-semibold text-muted">
              URL (slug)
              <span className="mt-1 flex items-center rounded-xl border border-line bg-surface pl-3 text-xs text-muted focus-within:border-brand-blue">
                /blog/
                <input value={data.slug} onChange={(e) => set("slug", e.target.value)} placeholder="শিরোনাম থেকে তৈরি হবে" className="min-w-0 flex-1 rounded-r-xl bg-white px-2 py-2.5 text-sm text-navy-800 outline-none" />
              </span>
            </label>
            <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-line p-3 hover:bg-surface">
              <input type="checkbox" checked={data.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4 accent-brand-amber" />
              <span className="text-sm">
                <span className="flex items-center gap-1 font-semibold text-navy-800"><Star className="h-4 w-4 text-brand-amber" /> ফিচার্ড পোস্ট</span>
                <span className="text-xs text-muted">ব্লগের শুরুতে বড় করে দেখাবে</span>
              </span>
            </label>
          </Panel>
        </aside>
      </div>

      {toast && (
        <div role="status" className={`animate-reveal fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white shadow-xl ${toast.ok ? "bg-navy-800" : "bg-brand-red"}`}>
          {toast.ok && <CheckCircle2 className="h-5 w-5 text-brand-leaf" />}
          {toast.msg}
        </div>
      )}
    </main>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-4">
      <h2 className="mb-3 text-sm font-bold text-navy-800">{title}</h2>
      {children}
    </section>
  );
}
