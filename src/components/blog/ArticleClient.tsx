"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { Check, Link2, MessageCircle, X } from "lucide-react";
import { FacebookIcon } from "@/components/BrandIcons";
import type { Heading } from "@/lib/posts";
import { useLanguage } from "@/components/LanguageProvider";

/** উপরে পড়ার অগ্রগতি বার */
export function ReadingProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = document.getElementById("article-body");
    const on = () => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setP(Math.min(1, Math.max(0, (-r.top + 120) / Math.max(total, 1))));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-1" aria-hidden="true">
      <div className="h-full origin-left bg-gradient-to-r from-brand-blue via-brand-leaf to-brand-amber" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

export function ReadingTime({ minutes }: { minutes: number }) {
  const { t } = useLanguage();
  return <>{minutes} {t("মিনিটে পড়া")}</>;
}

export function LocalizedDate({ date }: { date: string | null }) {
  const { language } = useLanguage();
  if (!date) return null;
  const locale = language === "en" ? "en-US" : "bn-BD";
  return <>{new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(date))}</>;
}

/** সূচিপত্র — স্ক্রল করলে বর্তমান অংশ হাইলাইট হয় */
export function Toc({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);
  const { t } = useLanguage();
  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [headings]);

  return (
    <nav aria-label={t("এই লেখায়")}>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted">{t("এই লেখায়")}</p>
      <ul className="mt-4 space-y-1 border-l-2 border-line">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              className={`-ml-0.5 block border-l-2 py-1.5 text-sm leading-snug transition ${h.level === 3 ? "pl-7" : "pl-4"} ${
                active === h.id ? "border-brand-green font-semibold text-navy-800" : "border-transparent text-muted hover:text-navy-800"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** শেয়ার বাটন */
export function Share({ title, vertical = false }: { title: string; vertical?: boolean }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);

  const btn = "grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy-800 transition hover:-translate-y-0.5 hover:border-navy-800/30 hover:shadow-md";
  return (
    <div className={`flex gap-2 ${vertical ? "flex-col items-center" : "items-center"}`}>
      {vertical && <span className="mb-1 text-[11px] font-bold uppercase tracking-widest text-muted [writing-mode:vertical-rl] rotate-180">{t("শেয়ার")}</span>}
      <a className={btn} href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label={t("Facebook-এ শেয়ার")}>
        <FacebookIcon className="h-[18px] w-[18px] text-[#1877F2]" />
      </a>
      <a className={btn} href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" aria-label={t("WhatsApp-এ শেয়ার")}>
        <MessageCircle className="h-[18px] w-[18px] text-[#25D366]" />
      </a>
      <button
        type="button"
        className={btn}
        aria-label={t("লিংক কপি করুন")}
        onClick={async () => {
          await navigator.clipboard?.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }}
      >
        {copied ? <Check className="h-[18px] w-[18px] text-brand-green" /> : <Link2 className="h-[18px] w-[18px]" />}
      </button>
    </div>
  );
}

/** লেখার ভেতরের ছবিতে ক্লিক করলে বড় করে দেখায় */
export function Lightbox() {
  const { t } = useLanguage();
  const [img, setImg] = useState<{ src: string; alt: string } | null>(null);
  useEffect(() => {
    const body = document.getElementById("article-body");
    const on = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "IMG") setImg({ src: (t as HTMLImageElement).src, alt: (t as HTMLImageElement).alt });
    };
    body?.addEventListener("click", on);
    return () => body?.removeEventListener("click", on);
  }, []);
  useEffect(() => {
    if (!img) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setImg(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [img]);
  if (!img) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={t("ছবি")} className="fixed inset-0 z-[80] grid place-items-center bg-navy-950/90 p-4 backdrop-blur" onClick={() => setImg(null)}>
      <button className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={t("বন্ধ করুন")}>
        <X className="h-5 w-5" />
      </button>
      <figure className="animate-reveal max-h-full">
        <img src={img.src} alt={img.alt} referrerPolicy="no-referrer" className="max-h-[85vh] max-w-full rounded-xl object-contain" />
        {img.alt && <figcaption className="mt-3 text-center text-white/70">{img.alt}</figcaption>}
      </figure>
    </div>
  );
}
