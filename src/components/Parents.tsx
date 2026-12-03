"use client";

import { ShieldCheck, Route, ClipboardList, PhoneCall, PlayCircle } from "lucide-react";
import { YoutubeIcon as Youtube, FacebookIcon as Facebook } from "./BrandIcons";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

const points = [
  { icon: Route, t: "পরিষ্কার পদ্ধতি", d: "কোন অধ্যায় কবে, কীভাবে পড়ানো হবে — শুরুতেই জানিয়ে দেওয়া হয়।" },
  { icon: ClipboardList, t: "প্রতি অধ্যায় শেষে পরীক্ষা", d: "লিখিত পরীক্ষা, বোর্ড প্রশ্ন ও মডেল টেস্টে কোথায় দুর্বলতা, কোথায় উন্নতি — নিয়মিত যাচাই।" },
  { icon: PhoneCall, t: "নিয়মিত অগ্রগতি জানানো", d: "সন্তানের অগ্রগতি অভিভাবককে নিয়মিত জানানো হয়; যেকোনো প্রশ্নে মেন্টরদের সাথে সরাসরি কথা বলতে পারবেন।" },
];

export function Parents() {
  const { t: translate } = useLanguage();
  return (
    <section id="parents" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            center={false}
            eyebrow={translate("অভিভাবকদের জন্য")}
            title={translate("আপনার সন্তানের পড়াশোনা নিয়ে আমরা সিরিয়াস")}
            sub={translate("সন্তানের রেজাল্ট নিয়ে দুশ্চিন্তা স্বাভাবিক। আমরা চাই সে বিষয়গুলো সত্যিই বুঝুক — যাতে পরীক্ষায় তো বটেই, ভবিষ্যতেও কাজে লাগে।")}
          />
          <div className="mt-8 flex gap-4 rounded-2xl border-l-4 border-brand-leaf bg-white p-5 shadow-sm">
            <ShieldCheck className="h-7 w-7 shrink-0 text-brand-green" />
            <p className="leading-relaxed text-ink">
              <strong>{translate("আমরা GPA-5-এর গ্যারান্টি দিই না।")}</strong> {translate("আমরা দিই পরিষ্কার পদ্ধতি, নিয়মিত গাইডেন্স আর সৎ ফিডব্যাক — যেটা ভালো ফলাফলের আসল ভিত্তি।")}
            </p>
          </div>
        </div>

        <ul className="space-y-4">
          {points.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-blue-soft text-brand-blue">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy-800">{translate(t)}</h3>
                <p className="mt-1 leading-relaxed text-muted">{translate(d)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function FreeResources() {
  const { t: translate } = useLanguage();
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900 p-8 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="flex items-center gap-2 font-bold text-brand-amber"><PlayCircle className="h-5 w-5" /> {translate("ভর্তির আগেই দেখে নাও")}</p>
            <h2 className="mt-2 text-3xl font-bold leading-snug">{translate("আমরা কীভাবে পড়াই, ফ্রিতে দেখো")}</h2>
            <p className="mt-3 text-lg text-white/70">
              {translate("আমাদের YouTube চ্যানেল আর Facebook পেজে সাজেশন ভিডিও ও ক্লাসের অংশ নিয়মিত দেওয়া হয়।")}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={site.youtube || "#"}
              target={site.youtube ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#FF0000] py-4 text-lg font-bold text-white transition hover:-translate-y-0.5"
            >
              <Youtube className="h-6 w-6" /> {translate("YouTube চ্যানেল")}
            </a>
            <a
              href={site.facebook || "#"}
              target={site.facebook ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#1877F2] py-4 text-lg font-bold text-white transition hover:-translate-y-0.5"
            >
              <Facebook className="h-6 w-6" /> {translate("ফেসবুক পেজ")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
