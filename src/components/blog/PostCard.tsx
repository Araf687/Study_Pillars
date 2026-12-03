/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readingMinutes, type Post } from "@/lib/posts";
import { LocalizedDate, ReadingTime } from "./ArticleClient";

const tones = [
  "bg-navy-800 text-white",
  "bg-brand-green text-white",
  "bg-brand-amber-soft text-navy-800",
  "bg-brand-sky-soft text-navy-800",
];

export function Meta({ post, light = false }: { post: Post; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm ${light ? "text-white/65" : "text-muted"}`}>
      <span><LocalizedDate date={post.publishedAt} /></span>
      <span aria-hidden="true">·</span>
      <span><ReadingTime minutes={readingMinutes(post.content)} /></span>
    </p>
  );
}

export function CategoryPill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${className}`}>{children}</span>;
}

/** Pinterest-ধাঁচের কার্ড — ছবির নিজস্ব উচ্চতা রাখে, তাই কলাম-গ্রিডে সুন্দর মিশে যায় */
export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  if (!post.cover) {
    const tone = tones[index % tones.length];
    const dark = tone.includes("text-white");
    return (
      <Link href={`/blog/${post.slug}`} className={`group mb-6 block break-inside-avoid rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${tone}`}>
        <CategoryPill className={dark ? "bg-white/15 text-white" : "bg-white text-navy-800"}>{post.category}</CategoryPill>
        <h3 className="mt-5 text-2xl font-bold leading-snug">{post.title}</h3>
        <p className={`mt-3 line-clamp-4 leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-between">
          <Meta post={post} light={dark} />
          <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${post.slug}`} className="group mb-6 block break-inside-avoid">
      <div className="relative overflow-hidden rounded-3xl bg-surface">
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <CategoryPill className="absolute left-4 top-4 bg-white/90 text-navy-800 backdrop-blur">{post.category}</CategoryPill>
        <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-white text-navy-800 opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
      <div className="px-1 pt-4">
        <Meta post={post} />
        <h3 className="mt-1.5 text-xl font-bold leading-snug text-navy-800 decoration-brand-amber decoration-2 underline-offset-4 group-hover:underline">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}
