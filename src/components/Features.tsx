"use client";

import { Briefcase, Lightbulb, Cpu, MonitorPlay, PenLine, Users, FileCheck2, ClipboardList, NotebookText, MessageSquareHeart } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

/** ব্রোশিওরের "আমাদের বৈশিষ্ট্যসমূহ" — ১০টি পয়েন্ট */
const features = [
  { icon: Briefcase, t: "ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়ারদের কাছে আইসিটি শেখার সুযোগ" },
  { icon: Lightbulb, t: "কনসেপ্ট-ভিত্তিক ক্লাস — আগে বোঝা, তারপর অনুশীলন" },
  { icon: Cpu, t: "এইচটিএমএল, সি প্রোগ্রামিং ও লজিক গেটে হাতে-কলমে প্র্যাকটিক্যাল" },
  { icon: MonitorPlay, t: "ওয়েবসাইট, প্রোগ্রাম ও নেটওয়ার্কের রিয়েল-ওয়ার্ল্ড ডেমো" },
  { icon: PenLine, t: "গ্রামার থেকে রাইটিং — ইংরেজির প্রতিটি টপিক ধাপে ধাপে" },
  { icon: Users, t: "ছোট ব্যাচে প্রত্যেক শিক্ষার্থীর প্রতি আলাদা মনোযোগ" },
  { icon: FileCheck2, t: "প্রতি অধ্যায় শেষে লিখিত পরীক্ষা ও মূল্যায়ন" },
  { icon: ClipboardList, t: "বোর্ড প্রশ্ন ও মডেল টেস্টে নিয়মিত অনুশীলন" },
  { icon: NotebookText, t: "সহজ ভাষায় তৈরি হ্যান্ডনোট ও লেকচার শিট" },
  { icon: MessageSquareHeart, t: "অভিভাবককে নিয়মিত অগ্রগতি জানানোর ব্যবস্থা" },
];

const tints = ["text-brand-blue-deep bg-brand-blue-soft", "text-brand-green bg-brand-green-soft", "text-[#b07818] bg-brand-amber-soft", "text-brand-red bg-brand-red/10"];

export function Features() {
  const { t: translate } = useLanguage();
  return (
    <section id="features" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow={translate("আমাদের বৈশিষ্ট্যসমূহ")} title={translate("কেন Study Pillars?")} sub={translate("ভালো ফলাফলের জন্য যা দরকার — বোঝা, অনুশীলন আর নিয়মিত যাচাই — সবই এক জায়গায়।")} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {features.map(({ icon: Icon, t }, i) => (
            <li key={t} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-navy-800/5 lg:flex-col">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tints[i % 4]}`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className="font-semibold leading-relaxed text-navy-800">{translate(t)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
