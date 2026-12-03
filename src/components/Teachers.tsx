/* eslint-disable @next/next/no-img-element */
"use client";

import { Code2, Globe, Network, Server, Cpu, Puzzle, UserRound } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const ictAreas = [
  { icon: Code2, t: "Software Development" },
  { icon: Globe, t: "Web Application" },
  { icon: Network, t: "Networking" },
  { icon: Server, t: "IT Systems" },
  { icon: Cpu, t: "Software Engineering" },
  { icon: Puzzle, t: "Practical Tech Solutions" },
];

export function Teachers() {
  const { t } = useLanguage();
  const mentors = site.mentors.filter((m) => m.name);
  return (
    <section id="mentors" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={t("আমাদের মেন্টর")}
          title={t("ক্লাসরুমে ইন্ডাস্ট্রির অভিজ্ঞতা")}
          sub={t("আমাদের আইসিটি মেন্টররা বর্তমানে প্রযুক্তি খাতে কাজ করছেন। তাই বইয়ের প্রতিটা অধ্যায় বাস্তবে কোথায় ব্যবহার হয় — সেটা তারা নিজের কাজ থেকেই দেখাতে পারেন।")}
        />

        <ul className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {mentors.map((m) => (
            <li key={m.name} className="group overflow-hidden rounded-3xl border border-line bg-surface/50 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-800/10">
              <div className="relative aspect-square overflow-hidden bg-[#ebe7de]">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={m.name}
                    width={600}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <span className="grid h-full place-items-center text-muted"><UserRound className="h-14 w-14" /></span>
                )}
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-0.5 font-display text-xs font-semibold text-white shadow ${
                    m.subject === "ICT" ? "bg-brand-green" : "bg-brand-blue-deep"
                  }`}
                >
                  {m.subject}
                </span>
              </div>
              <div className="p-4 text-center sm:p-5">
                <p className="font-display text-lg font-bold text-navy-800 sm:text-xl">{m.name}</p>
                {m.role && <p className="mt-0.5 font-display text-sm text-muted">{m.role}</p>}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-3xl bg-navy-800 p-7 text-white sm:p-9">
          <p className="font-bold text-brand-amber">{t("আইসিটি মেন্টরদের কাজের ক্ষেত্র")}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ictAreas.map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2.5 rounded-xl bg-white/[0.07] px-3 py-3 text-[15px] font-semibold">
                <Icon className="h-5 w-5 shrink-0 text-brand-sky" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
