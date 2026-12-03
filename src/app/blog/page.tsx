/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer, MobileBar } from "@/components/Footer";
import { CategoryPill, Meta, PostCard } from "@/components/blog/PostCard";
import { bn, getPublishedPosts, plainText } from "@/lib/posts";
import { JsonLd } from "@/components/JsonLd";
import { absUrl, breadcrumbLd, orgId } from "@/lib/seo";
import { LanguageInput, LanguageText } from "@/components/LanguageProvider";

export const dynamic = "force-dynamic";

type SP = Promise<{ q?: string; category?: string }>;

const blogDescription = "HSC ICT and English learning tips, real-world examples, exam preparation, and advice for parents — Study Pillars Blog.";

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const { q, category } = await searchParams;
  const title = category ? `${category} — Blog` : "Blog — HSC ICT & English Learning Tips";
  const canonical = category ? `/blog?category=${encodeURIComponent(category)}` : "/blog";
  return {
    title,
    description: category ? `All Study Pillars articles about ${category}. ${blogDescription}` : blogDescription,
    alternates: { canonical },
    // সার্চ রেজাল্টের পাতা Google-এ ইনডেক্স হবে না (ডুপ্লিকেট এড়াতে)
    robots: q ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", url: canonical, title: `Study Pillars ${title}`, description: blogDescription, siteName: "Study Pillars", locale: "en_US" },
  };
}

export default async function BlogPage({ searchParams }: { searchParams: SP }) {
  const { q = "", category = "" } = await searchParams;
  const all = await getPublishedPosts();
  const cats = [...new Set(all.map((p) => p.category))];

  const needle = q.trim().toLowerCase();
  const filtered = all.filter(
    (p) =>
      (!category || p.category === category) &&
      (!needle || [p.title, p.excerpt, p.tags.join(" "), plainText(p.content)].join(" ").toLowerCase().includes(needle)),
  );

  const browsing = !q && !category;
  const featured = browsing ? (all.find((p) => p.featured) ?? all[0]) : undefined;
  const rest = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active ? "border-navy-800 bg-navy-800 text-white" : "border-line bg-white text-navy-800 hover:border-navy-800/40"
    }`;
  const catHref = (c?: string) => (c ? `/blog?category=${encodeURIComponent(c)}` : "/blog");

  return (
    <>
      <Navbar />
      <main id="main" className="bg-white pt-[72px]">
        {/* ── হেডার ── */}
        <section className="bg-dots relative overflow-hidden bg-surface">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 lg:pt-24">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-brand-red">
              <span className="h-px w-8 bg-brand-red" /> <LanguageText text="Study Pillars ব্লগ" />
            </p>
            <div className="mt-5 grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
              <h1 className="text-3xl font-bold leading-[1.15] text-navy-800 sm:text-6xl">
                <LanguageText text="বইয়ের বাইরের" />{" "}<span className="relative whitespace-nowrap text-brand-green">
                  <LanguageText text="শেখা," />
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 9C50 3 150 1 198 7" stroke="#ECAD43" strokeWidth="5" fill="none" strokeLinecap="round" />
                  </svg>
                </span> <br className="hidden sm:block" />
                <LanguageText text="বাস্তবের গল্প।" />
              </h1>
              <div>
                <p className="text-lg leading-relaxed text-muted"><LanguageText text="ICT আর English শেখার টিপস, বাস্তব উদাহরণ, পরীক্ষার প্রস্তুতি আর অভিভাবকদের জন্য পরামর্শ।" /></p>
                <form action="/blog" className="relative mt-5">
                  {category && <input type="hidden" name="category" value={category} />}
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                  <LanguageInput
                    name="q"
                    defaultValue={q}
                    placeholderText="কী খুঁজছো?"
                    className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-28 text-navy-800 shadow-sm outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15"
                  />
                  <button className="absolute inset-y-1.5 right-1.5 rounded-xl bg-navy-800 px-5 text-sm font-bold text-white"><LanguageText text="খুঁজুন" /></button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ── ক্যাটাগরি ── */}
        {cats.length > 0 && (
          <nav aria-label="Categories" className="sticky top-[72px] z-30 border-b border-line bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 [scrollbar-width:none]">
              <Link href={catHref()} className={chip(!category)}><LanguageText text="সব লেখা" /></Link>
              {cats.map((c) => (
                <Link key={c} href={catHref(c)} className={chip(category === c)}>{c}</Link>
              ))}
            </div>
          </nav>
        )}

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          {/* ── ফিচার্ড ── */}
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group mb-16 grid overflow-hidden rounded-[2rem] bg-navy-900 text-white lg:grid-cols-[1.25fr_1fr]">
              <div className="relative min-h-[260px] overflow-hidden bg-navy-800">
                {featured.cover ? (
                  <img src={featured.cover} alt="" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                ) : (
                  <div className="bg-grid absolute inset-0 grid place-items-center">
                    <span className="font-display text-7xl font-bold text-white/10">STUDY PILLARS</span>
                  </div>
                )}
              </div>
              <div className="relative flex flex-col justify-center p-8 sm:p-12">
                <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center gap-2">
                    <CategoryPill className="bg-brand-amber text-navy-950"><LanguageText text="✦ ফিচার্ড" /></CategoryPill>
                    <CategoryPill className="bg-white/10 text-white">{featured.category}</CategoryPill>
                  </div>
                  <h2 className="mt-6 text-3xl font-bold leading-snug sm:text-4xl">{featured.title}</h2>
                  <p className="mt-4 line-clamp-3 text-lg leading-relaxed text-white/70">{featured.excerpt}</p>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <Meta post={featured} light />
                    <span className="flex items-center gap-2 font-bold text-brand-amber">
                      <LanguageText text="পড়ো" /> <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {!browsing && (
            <p className="mb-8 text-muted">
              {q && <>“<b className="text-navy-800">{q}</b>” — </>}
              <LanguageText text={bn(filtered.length)} /> <LanguageText text="টি লেখা পাওয়া গেছে" />
              {(q || category) && (
                <Link href="/blog" className="ml-3 font-semibold text-brand-blue-deep underline underline-offset-4"><LanguageText text="সব দেখুন" /></Link>
              )}
            </p>
          )}

          {rest.length > 0 ? (
            <>
              {browsing && <h2 className="mb-8 text-2xl font-bold text-navy-800"><LanguageText text="সাম্প্রতিক লেখা" /></h2>}
              <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
                {rest.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
              </div>
            </>
          ) : (
            !featured && (
              <div className="rounded-3xl border border-dashed border-line px-6 py-24 text-center">
                <p className="text-5xl" aria-hidden="true">📝</p>
                <p className="mt-4 text-xl font-bold text-navy-800"><LanguageText text={all.length ? "কোনো লেখা মেলেনি" : "শীঘ্রই নতুন লেখা আসছে"} /></p>
                <p className="mt-2 text-muted"><LanguageText text={all.length ? "অন্য শব্দ দিয়ে খুঁজে দেখো।" : "আমাদের Facebook পেজ আর YouTube চ্যানেলে চোখ রাখো।"} /></p>
              </div>
            )
          )}
        </div>
      </main>
      <Footer />
      <MobileBar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Blog",
              "@id": absUrl("/blog#blog"),
              url: absUrl("/blog"),
              name: "Study Pillars ব্লগ",
              description: blogDescription,
              inLanguage: "bn-BD",
              publisher: { "@id": orgId },
              blogPost: all.slice(0, 20).map((p) => ({
                "@type": "BlogPosting",
                headline: p.title,
                url: absUrl(`/blog/${encodeURIComponent(p.slug)}`),
                datePublished: p.publishedAt,
                ...(p.cover ? { image: p.cover } : {}),
              })),
            },
            breadcrumbLd([{ name: "হোম", path: "/" }, { name: "ব্লগ", path: "/blog" }]),
          ],
        }}
      />
    </>
  );
}
