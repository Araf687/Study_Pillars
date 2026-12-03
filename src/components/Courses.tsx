"use client";

import { CalendarDays, Clock, Users, CalendarCheck, Check, Tag, Gift, HeartHandshake } from "lucide-react";
import { site, ph } from "@/config/site";
import { SectionHeading } from "./SectionHeading";
import { SubjectLink } from "./SubjectLink";
import { useLanguage } from "./LanguageProvider";

const englishParts = [
  { t: "Grammar — একদম বেসিক থেকে", r: "Tense, Voice, Narration, Right form — নিয়ম কেন, সেটা বুঝে" },
  { t: "Vocabulary ও Sentence making", r: "নিজের কথা নিজের ভাষায় সঠিকভাবে লেখা" },
  { t: "Reading Comprehension", r: "প্যাসেজ পড়ে দ্রুত মূল তথ্য বের করা" },
  { t: "Writing — Paragraph, Letter, Email, Story", r: "মুখস্থ নয়, নিজে লেখার কাঠামো শেখা" },
];

const ictChapters = [
  { n: "১", t: "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত", r: "AI, রোবটিক্স, Cloud — আজকের প্রযুক্তি কীভাবে কাজ করে" },
  { n: "২", t: "কমিউনিকেশন সিস্টেম ও নেটওয়ার্কিং", r: "Wi-Fi, মোবাইল নেটওয়ার্ক, রাউটার" },
  { n: "৩", t: "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস", r: "Logic Gate হাতে-কলমে — কম্পিউটার কেন 0 আর 1 বোঝে" },
  { n: "৪", t: "ওয়েব ডিজাইন পরিচিতি ও HTML", r: "নিজের হাতে একটা ওয়েবপেজ বানানো" },
  { n: "৫", t: "প্রোগ্রামিং ভাষা (C)", r: "লজিক বানানো — মুখস্থ নয়" },
  { n: "৬", t: "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম", r: "অ্যাপ কীভাবে তথ্য জমা রাখে ও খোঁজে" },
];

function BatchInfo() {
  const { t: translate } = useLanguage();
  const rows = [
    { icon: Tag, label: "নতুন ব্যাচ", v: ph(site.batch.name, "ব্যাচের নাম") },
    { icon: CalendarDays, label: "ক্লাসের দিন", v: ph(site.batch.daysPerWeek, "দিন") },
    { icon: Clock, label: "সময়", v: ph(site.batch.duration, "সময়") },
    { icon: CalendarCheck, label: "ভর্তি শুরু", v: ph(site.batch.admissionStart, "তারিখ") },
  ];
  return (
    <div className="mt-12 overflow-hidden rounded-3xl bg-navy-800 text-white">
      <div className="p-5 sm:p-7">
        <h3 className="text-2xl font-bold">{translate("ব্যাচ ও সময়সূচি")}</h3>
        <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {rows.map(({ icon: Icon, label, v }) => (
            <div key={label} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-4">
              <Icon className="h-6 w-6 shrink-0 text-brand-amber" />
              <div>
                <dt className="text-sm text-white/60">{translate(label)}</dt>
                <dd className="font-semibold">{translate(v)}</dd>
              </div>
            </div>
          ))}
        </dl>
        <ul className="mt-5 grid gap-3 border-t border-brand-amber/40 pt-5 md:grid-cols-2">
          <li className="flex gap-3">
            <Gift className="h-5 w-5 shrink-0 text-brand-amber" />
            <span>{translate("ইংরেজি ও আইসিটি একসাথে নিলে বিশেষ সুবিধা")} — {translate(ph(site.batch.comboOffer, "বিস্তারিত"))}</span>
          </li>
          <li className="flex gap-3">
            <HeartHandshake className="h-5 w-5 shrink-0 text-brand-amber" />
            <span>{translate("মেধাবী ও অসচ্ছল শিক্ষার্থীদের জন্য বিশেষ বিবেচনা")} — {translate(ph(site.batch.scholarship, "বিস্তারিত"))}</span>
          </li>
          <li className="flex gap-3">
            <Users className="h-5 w-5 shrink-0 text-brand-amber" />
            <span>{translate("ছোট ব্যাচ")} — {translate(ph(site.batch.size, "ব্যাচ সাইজ"))}</span>
          </li>
        </ul>
      </div>
      <div className="brand-stripe" aria-hidden="true" />
    </div>
  );
}

export function Courses() {
  const { t: translate } = useLanguage();
  return (
    <section id="courses" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={translate("কোর্সসমূহ")}
          title={translate("HSC English & ICT — পূর্ণ প্রস্তুতি")}
          sub={`${translate(site.session)}. ${translate("HSC ১ম ও ২য় বর্ষের শিক্ষার্থীদের জন্য — কনসেপ্ট, বাস্তব উদাহরণ আর নিয়মিত অনুশীলনে পুরো সিলেবাস।")}`}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* English */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-line border-l-[6px] border-l-brand-blue bg-white shadow-sm">
            <div className="relative bg-navy-800 p-7 text-white">
              <p className="text-sm font-semibold text-brand-sky">{translate("কোর্স ০১")}</p>
              <h3 className="mt-1 text-3xl font-bold">{translate("এইচএসসি ইংরেজি")}</h3>
              <p className="mt-1 font-semibold text-brand-amber">{translate("১ম ও ২য় পত্র")}</p>
              <p className="mt-2 text-white/75">{translate("গ্রামার, রাইটিং ও রিডিং কম্প্রিহেনশন — পূর্ণ প্রস্তুতি")}</p>
              <span className="absolute right-6 top-5 font-display text-5xl font-bold text-brand-amber/30" aria-hidden="true">Aa</span>
            </div>
            <ul className="flex-1 divide-y divide-line px-7 py-3">
              {englishParts.map((c) => (
                <li key={c.t} className="flex gap-4 py-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-blue-soft text-brand-blue-deep">
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-navy-800">{translate(c.t)}</p>
                    <p className="text-sm text-muted">{translate(c.r)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mx-7 rounded-2xl bg-brand-amber-soft p-4 text-sm leading-relaxed text-ink">
              {translate("English শুধু পরীক্ষার বিষয় নয় — উচ্চশিক্ষা, ফ্রিল্যান্সিং, ইন্টারভিউ আর প্রফেশনাল যোগাযোগের মূল দক্ষতা।")}
            </div>
            <div className="p-7">
              <SubjectLink subject="English" className="block rounded-xl bg-brand-blue-deep py-3.5 text-center font-bold text-white transition hover:bg-navy-800">
                {translate("ইংরেজি কোর্সে ভর্তির তথ্য নাও")}
              </SubjectLink>
            </div>
          </article>

          {/* ICT */}
          <article className="flex flex-col overflow-hidden rounded-3xl border border-line border-l-[6px] border-l-brand-leaf bg-white shadow-sm">
            <div className="relative bg-navy-800 p-7 text-white">
              <p className="text-sm font-semibold text-brand-leaf">{translate("কোর্স ০২")}</p>
              <h3 className="mt-1 text-3xl font-bold">{translate("এইচএসসি আইসিটি")}</h3>
              <p className="mt-1 font-semibold text-brand-amber">{translate("৬টি অধ্যায়ই, পূর্ণ সিলেবাস")}</p>
              <p className="mt-2 text-white/75">{translate("প্র্যাকটিক্যালসহ — পড়াবেন ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়াররা")}</p>
              <span className="absolute right-6 top-5 font-mono text-5xl text-brand-amber/30" aria-hidden="true">{"</>"}</span>
            </div>
            <ol className="flex-1 divide-y divide-line px-7 py-3">
              {ictChapters.map((c) => (
                <li key={c.n} className="flex gap-4 py-3.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-green-soft font-bold text-brand-green">{translate(c.n)}</span>
                  <div>
                    <p className="font-semibold text-navy-800">{translate(c.t)}</p>
                    <p className="text-sm text-muted">{translate("বাস্তবে:")} {translate(c.r)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="p-7 pt-2">
              <SubjectLink subject="ICT" className="block rounded-xl bg-brand-green py-3.5 text-center font-bold text-white transition hover:bg-navy-800">
                {translate("আইসিটি কোর্সে ভর্তির তথ্য নাও")}
              </SubjectLink>
            </div>
          </article>
        </div>

        <BatchInfo />
      </div>
    </section>
  );
}
