"use client";

import { Lightbulb, Wrench, ClipboardCheck, HelpCircle, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { LogoMark } from "./Logo";
import { useLanguage } from "./LanguageProvider";

const pillars = [
  { icon: Lightbulb, color: "bg-brand-amber", title: "কনসেপ্ট আগে", text: "উত্তর কী — তার আগে বোঝাই কেন এমন হয়।" },
  { icon: Wrench, color: "bg-brand-sky", title: "বাস্তব উদাহরণ", text: "প্রতিটা টপিক মিলিয়ে দেখাই বাস্তব প্রযুক্তি ও জীবনের সাথে।" },
  { icon: ClipboardCheck, color: "bg-brand-leaf", title: "নিয়মিত প্র্যাকটিস", text: "ক্লাসের পর প্র্যাকটিস ও পরীক্ষা — বোঝাটা পাকা করতে।" },
  { icon: HelpCircle, color: "bg-brand-red text-white", title: "Doubt solving", text: "প্রশ্ন করতে লজ্জা নেই। না বোঝা পর্যন্ত আবার বোঝানো।" },
];

const shifts = [
  ["বিভ্রান্তি", "পরিষ্কার বোঝা"],
  ["মুখস্থ", "কনসেপ্ট"],
  ["ভয়", "আত্মবিশ্বাস"],
  ["শুধু থিওরি", "প্র্যাকটিক্যাল"],
];

export function Method() {
  const { t } = useLanguage();
  return (
    <section id="method" className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow={t("আমাদের পদ্ধতি")}
          title={t("যে ৪টি পিলারের উপর দাঁড়িয়ে তোমার বোঝা")}
          sub={t("আমাদের লোগোর টর্চের হাতলটাই একটা পিলার — যেটা ধরে রাখে বোঝার আলো। প্রতিটা ক্লাস দাঁড়িয়ে থাকে এই চারটি পিলারের উপর।")}
        />

        {/* Pillars visual */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="flex flex-col items-center">
            <LogoMark className="h-16 w-auto" animated />
            <div className="mt-2 w-full rounded-t-2xl bg-gradient-to-r from-brand-leaf via-brand-sky to-brand-blue px-6 py-3 text-center font-bold text-navy-950">
              {t("তোমার বোঝা ও আত্মবিশ্বাস")}
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 bg-white/[0.03] p-3 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map(({ icon: Icon, color, title, text }, i) => (
              <li key={title} className="relative rounded-b-xl rounded-t-sm border-t-4 border-white/20 bg-navy-800 p-6">
                <span className="absolute right-4 top-3 font-display text-3xl font-bold text-white/10">0{i + 1}</span>
                <span className={`grid h-11 w-11 place-items-center rounded-xl ${color} text-navy-950`}>
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-bold">{t(title)}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{t(text)}</p>
              </li>
            ))}
          </ul>
          <div className="h-3 rounded-b-2xl bg-navy-700" aria-hidden="true" />
        </div>

        {/* Transformation */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold">{t("যে পরিবর্তনটা আমরা দেখতে চাই")}</h3>
          <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
            {shifts.map(([from, to]) => (
              <li key={from} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
                <span className="text-white/50 line-through decoration-brand-red/70">{t(from)}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-brand-amber" />
                <span className="font-bold text-brand-leaf">{t(to)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
