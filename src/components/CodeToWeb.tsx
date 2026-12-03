"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

const CODE: { text: string; cls: string }[][] = [
  [{ text: "#include <stdio.h>", cls: "text-[#e0716b]" }],
  [
    { text: "int ", cls: "text-brand-sky" },
    { text: "a = ", cls: "text-white" },
    { text: "10", cls: "text-brand-amber" },
    { text: ", b = ", cls: "text-white" },
    { text: "5", cls: "text-brand-amber" },
    { text: ";", cls: "text-white" },
  ],
  [
    { text: "printf", cls: "text-brand-blue" },
    { text: '("%d", a + b);', cls: "text-white" },
  ],
  [
    { text: "return ", cls: "text-brand-amber" },
    { text: "0", cls: "text-brand-amber" },
    { text: ";", cls: "text-white" },
  ],
];
const TOTAL = CODE.reduce((n, l) => n + l.reduce((m, t) => m + t.text.length, 0), 0);

/** হিরো ভিজ্যুয়াল — ব্যানারের মতো grammar.txt আর index.c কার্ড; কোড টাইপ হয়, তারপর OUTPUT আসে */
export function CodePanel() {
  const { t: translate } = useLanguage();
  const [chars, setChars] = useState(TOTAL);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let hold = 0;
    setChars(0);
    const id = setInterval(() => {
      if (n >= TOTAL) {
        if (++hold > 60) {
          n = 0;
          hold = 0;
        }
      } else n++;
      setChars(n);
    }, 60);
    return () => clearInterval(id);
  }, []);

  let left = chars;
  const done = chars >= TOTAL;

  return (
    <div className="relative w-full max-w-[440px] pb-6 pt-6">
      {/* grammar.txt */}
      <div className="animate-float relative w-[78%] rounded-2xl border border-white/10 bg-navy-950 shadow-2xl shadow-black/40">
        <span className="absolute -right-6 -top-5 rounded-full border border-brand-amber/60 bg-navy-800 px-4 py-1.5 font-display text-sm text-white">
          Grammar
        </span>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-red" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-amber" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-leaf" />
          <span className="ml-3 border-b-2 border-brand-amber pb-0.5 font-mono text-xs text-white/70">grammar.txt</span>
        </div>
        <div className="px-5 py-5 font-display text-lg leading-relaxed text-white sm:text-xl">
          She <span className="text-brand-amber underline decoration-2 underline-offset-4">has finished</span>
          <br />
          her homework.
          <span className="mt-3 block w-fit rounded-full border border-brand-leaf/40 bg-brand-leaf/10 px-3 py-0.5 text-sm text-brand-leaf">
            Present Perfect
          </span>
        </div>
      </div>

      {/* index.c */}
      <div className="relative -mt-6 ml-auto w-[82%] rounded-2xl border border-white/10 bg-navy-950 shadow-2xl shadow-black/50">
        <span className="absolute -top-5 right-2 rounded-full border border-brand-amber/60 bg-navy-800 px-4 py-1.5 font-display text-sm text-white">
          HTML
        </span>
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-red" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-amber" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-leaf" />
          <span className="ml-3 border-b-2 border-brand-amber pb-0.5 font-mono text-xs text-white/70">index.c</span>
        </div>
        <pre className="min-h-[124px] px-5 pt-4 font-mono text-[13px] leading-7 sm:text-sm" aria-label={translate("C প্রোগ্রাম: a + b যোগফল প্রিন্ট করে")}>
          {CODE.map((line, i) => {
            const out = line.map((tok, j) => {
              const take = Math.max(0, Math.min(tok.text.length, left));
              left -= take;
              return take ? (
                <span key={j} className={tok.cls}>
                  {tok.text.slice(0, take)}
                </span>
              ) : null;
            });
            return <div key={i}>{out}</div>;
          })}
        </pre>
        <div className="px-5 pb-6">
          <div className={`inline-flex items-center gap-3 rounded-xl border border-white/10 bg-navy-900 px-4 py-2.5 transition-all duration-500 ${done ? "opacity-100" : "opacity-30"}`}>
            <span className="font-mono text-xs tracking-[0.2em] text-white/50">OUTPUT</span>
            <span className="font-mono text-xl font-bold text-brand-leaf">{done ? "15" : "_"}</span>
          </div>
        </div>
        <span className="absolute -bottom-5 right-6 rounded-full border border-brand-amber/60 bg-navy-800 px-4 py-1.5 font-display text-sm text-white">
          Logic Gate
        </span>
      </div>
    </div>
  );
}
