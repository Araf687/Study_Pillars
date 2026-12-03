/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer, MobileBar } from "@/components/Footer";
import { PostCard } from "@/components/blog/PostCard";
import { Lightbox, LocalizedDate, ReadingProgress, ReadingTime, Share, Toc } from "@/components/blog/ArticleClient";
import { getPostBySlug, getPublishedPosts, plainText, readingMinutes, withHeadingIds } from "@/lib/posts";
import { JsonLd } from "@/components/JsonLd";
import { absUrl, breadcrumbLd, orgId, siteUrl } from "@/lib/seo";
import { site } from "@/config/site";
import { LanguageText } from "@/components/LanguageProvider";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

async function load(slug: string) {
  const post = await getPostBySlug(decodeURIComponent(slug));
  return post && post.status === "published" ? post : null;
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const url = `/blog/${encodeURIComponent(post.slug)}`;
  const image = post.cover
    ? { url: post.cover, alt: post.title }
    : { url: "/blog/opengraph-image", width: 1200, height: 630, alt: "Study Pillars Blog" };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: [...post.tags, post.category, "HSC", "Study Pillars"],
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: site.name,
      locale: "bn_BD",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      section: post.category,
      tags: post.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [image.url] },
  };
}

/** ছবির alt থাকলে নিচে ক্যাপশন বসায় */
function withFigures(html: string) {
  return html.replace(/<img([^>]*?)alt="([^"]+)"([^>]*)>/g, (_m, a, alt, b) => `<figure><img${a}alt="${alt}"${b} referrerpolicy="no-referrer"><figcaption>${alt}</figcaption></figure>`);
}

export default async function PostPage({ params }: { params: Params }) {
  const post = await load((await params).slug);
  if (!post) notFound();

  const { html, headings } = withHeadingIds(withFigures(post.content));
  const minutes = readingMinutes(post.content);
  const others = (await getPublishedPosts()).filter((p) => p.id !== post.id);
  const related = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 3);
  const showToc = headings.length >= 2;

  const postUrl = absUrl(`/blog/${encodeURIComponent(post.slug)}`);
  const jsonLd = {
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        url: postUrl,
        headline: post.title,
        description: post.excerpt,
        image: post.cover || absUrl("/blog/opengraph-image"),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "bn-BD",
        articleSection: post.category,
        keywords: post.tags.join(", "),
        wordCount: plainText(post.content).split(" ").filter(Boolean).length,
        timeRequired: `PT${minutes}M`,
        author: { "@type": post.author === site.name ? "Organization" : "Person", name: post.author, url: siteUrl },
        publisher: { "@id": orgId },
        isPartOf: { "@id": absUrl("/blog#blog") },
      },
      breadcrumbLd([
        { name: "হোম", path: "/" },
        { name: "ব্লগ", path: "/blog" },
        { name: post.category, path: `/blog?category=${encodeURIComponent(post.category)}` },
        { name: post.title, path: `/blog/${encodeURIComponent(post.slug)}` },
      ]),
    ],
  };

  return (
    <>
      <ReadingProgress />
      <Navbar />
      <main id="main" className="pt-[72px]">
        <article>
          {/* ── হেডার ── */}
          <header className="bg-dots bg-surface">
            <div className="mx-auto max-w-4xl px-4 pb-24 pt-12 text-center sm:px-6 lg:pt-20">
              <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-sm font-semibold">
                <Link href="/blog" className="flex items-center gap-1 text-muted hover:text-navy-800"><ArrowLeft className="h-4 w-4" /> <LanguageText text="ব্লগ" /></Link>
                <span className="text-line">/</span>
                <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className="rounded-full bg-brand-green-soft px-3 py-0.5 text-brand-green hover:bg-brand-green hover:text-white">
                  {post.category}
                </Link>
              </nav>
              <h1 className="mt-7 text-balance text-4xl font-bold leading-[1.2] text-navy-800 sm:text-5xl lg:text-[3.4rem]">{post.title}</h1>
              {post.excerpt && <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">{post.excerpt}</p>}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
                <span className="flex items-center gap-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy-800 font-display font-bold text-white">{post.author.charAt(0).toUpperCase()}</span>
                  <span className="text-left leading-tight">
                    <span className="block font-semibold text-navy-800">{post.author}</span>
                    <span className="text-xs">Study Pillars</span>
                  </span>
                </span>
                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> <LocalizedDate date={post.publishedAt} /></span>
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> <ReadingTime minutes={minutes} /></span>
              </div>
            </div>
          </header>

          {post.cover && (
            <div className="mx-auto -mt-14 max-w-6xl px-4 sm:px-6">
              <img src={post.cover} alt="" referrerPolicy="no-referrer" className="aspect-[16/9] w-full rounded-[1.75rem] object-cover shadow-[0_30px_60px_-20px_rgba(21,45,81,0.35)] sm:aspect-[2/1]" />
            </div>
          )}

          {/* ── মূল লেখা ── */}
          <div className={`mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-14 sm:px-6 ${showToc ? "lg:grid-cols-[56px_minmax(0,1fr)_220px]" : "lg:grid-cols-[56px_minmax(0,1fr)_56px]"}`}>
            <aside className="hidden lg:block">
              <div className="sticky top-28"><Share title={post.title} vertical /></div>
            </aside>

            <div className="min-w-0">
              {showToc && (
                <details className="mb-10 rounded-2xl border border-line bg-surface p-5 lg:hidden">
                  <summary className="cursor-pointer font-bold text-navy-800"><LanguageText text="এই লেখায় যা আছে" /></summary>
                  <div className="mt-4"><Toc headings={headings} /></div>
                </details>
              )}

              <div id="article-body" className="prose-blog prose-article mx-auto max-w-[720px]" dangerouslySetInnerHTML={{ __html: html }} />

              <footer className="mx-auto mt-14 max-w-[720px] border-t border-line pt-8">
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <Link key={t} href={`/blog?q=${encodeURIComponent(t)}`} className="rounded-full bg-surface px-3.5 py-1.5 text-sm font-medium text-navy-800 hover:bg-brand-sky-soft">
                        #{t}
                      </Link>
                    ))}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-semibold text-navy-800"><LanguageText text="লেখাটি কাজে লাগলে বন্ধুদের সাথে শেয়ার করো" /></p>
                  <Share title={post.title} />
                </div>
              </footer>
            </div>

            {showToc && (
              <aside className="hidden lg:block">
                <div className="sticky top-28"><Toc headings={headings} /></div>
              </aside>
            )}
          </div>
        </article>

        {/* ── ভর্তি CTA ── */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-8 py-12 text-white sm:px-14">
            <div className="bg-grid absolute inset-0" aria-hidden="true" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-amber">{site.session}</p>
                <p className="mt-2 max-w-xl text-2xl font-bold leading-snug sm:text-3xl">
                  <LanguageText text="ICT আর English শিখতে চাও" /> <span className="text-brand-leaf"><LanguageText text="বাস্তবের আলোকে?" /></span>
                </p>
              </div>
              <Link href="/#admission" className="flex shrink-0 items-center gap-2 rounded-xl bg-brand-red px-7 py-4 font-bold transition hover:-translate-y-0.5">
                <LanguageText text="ভর্তির তথ্য নাও" /> <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── আরও পড়ো ── */}
        {related.length > 0 && (
          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-3xl font-bold text-navy-800"><LanguageText text="আরও পড়ো" /></h2>
              <Link href="/blog" className="flex items-center gap-1 font-semibold text-brand-blue-deep hover:underline"><LanguageText text="সব লেখা" /> <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
              {related.map((p, i) => <PostCard key={p.id} post={p} index={i} />)}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <MobileBar />
      <Lightbox />
      <JsonLd data={jsonLd} />
    </>
  );
}
