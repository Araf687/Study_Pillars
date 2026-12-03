"use client";

import { Brain, FileQuestion, Languages, Code2 } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const problems = [
  { icon: FileQuestion, title: "প্রশ্ন একটু ঘুরলেই আটকে যাও?", text: "উত্তর মুখস্থ আছে, কিন্তু প্রশ্নের ধরন বদলালে কী লিখবে বুঝতে পারো না।" },
  { icon: Code2, title: "Programming মানেই ভয়?", text: "C, HTML-এর কোড মুখস্থ করো, কিন্তু লজিকটা কেন এমন — সেটা কেউ বোঝায়নি।" },
  { icon: Languages, title: "Grammar-এর নিয়ম আছে, ব্যবহার নেই?", text: "Tense, Voice-এর রুল জানো, কিন্তু নিজে একটা সঠিক বাক্য লিখতে গেলে দ্বিধা লাগে।" },
  { icon: Brain, title: "কোথা থেকে শুরু করবে বুঝছো না?", text: "আগের দুর্বলতা জমে জমে এখন পুরো বিষয়টাই কঠিন মনে হয়।" },
];

export function Problems() {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("এই অবস্থাগুলো কি তোমার সাথেও মেলে?")}
          title={<>{t("মুখস্থ নয়, এবার ")}<span className="text-brand-green">{t("বুঝে শেখো।")}</span></>}
          sub={t("ICT আর English-এ অনেক শিক্ষার্থীই আটকে যায়। দুর্বলতা থাকা স্বাভাবিক — কিন্তু সঠিক গাইডেন্স না পেলে গ্যাপটা বাড়তেই থাকে।")}
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-surface/60 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy-800">{t(title)}</h3>
              <p className="mt-2 leading-relaxed text-muted">{t(text)}</p>
            </li>
          ))}
        </ul>

        <figure className="relative mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl bg-navy-800 px-6 py-10 text-center sm:px-12">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-blue via-brand-leaf to-brand-amber" />
          <blockquote className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            “{t(site.coreLine)}”
          </blockquote>
          <figcaption className="mt-4 text-white/65">
            {t("তাই আমরা দোষ দিই না — পদ্ধতিটা বদলাই। আগে বোঝাই ")} <em className="not-italic text-brand-amber">{t("কেন")}</em>, {t("তারপর ")}
            <em className="not-italic text-brand-amber">{t("কী")}</em>।
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
