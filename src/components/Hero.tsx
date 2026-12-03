"use client";

import { ArrowDown, Lightbulb, UserCog, Code2, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { CodePanel } from "./CodeToWeb";
import { useLanguage } from "./LanguageProvider";

const facts = [
  { icon: Lightbulb, text: "কনসেপ্ট-ভিত্তিক ক্লাস" },
  { icon: UserCog, text: "ইঞ্জিনিয়ার আইসিটি শিক্ষক" },
  { icon: Code2, text: "হাতে-কলমে প্র্যাকটিক্যাল" },
];

export function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" className="relative overflow-hidden bg-surface pt-[72px]">
      <div className="grid lg:min-h-[640px] lg:grid-cols-[1.25fr_1fr]">
        {/* Left — cream, like the Facebook cover */}
        <div className="bg-dots relative flex items-center px-4 py-12 sm:px-6 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-12">
          <div className="animate-reveal w-full max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-red px-4 py-1.5 text-[15px] font-bold text-white">{t("ভর্তি চলছে · নতুন ব্যাচ")}</span>
              <span className="rounded-full border-2 border-navy-800 px-3 py-1 font-display text-sm font-semibold text-navy-800">
                HSC English &amp; ICT
              </span>
            </div>

            <p className="mt-6 flex items-center gap-3 font-bold text-brand-amber">
              <span className="h-0.5 w-8 bg-brand-amber" aria-hidden="true" /> {t(site.session)}
            </p>

            <h1 className="mt-3 text-[32px] font-bold leading-[1.25] text-navy-800 sm:text-5xl lg:text-[56px] lg:leading-[1.2]">
              {t("ইংরেজি ও আইসিটিতে")}
              <br />
              {t("গড়ে তোলো ")} <span className="text-brand-green">{t("মজবুত ভিত্তি")}</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
              {t("গ্রামার থেকে রাইটিং, এইচটিএমএল থেকে সি প্রোগ্রামিং — প্রতিটি অধ্যায় বুঝে, হাতে-কলমে।")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#admission"
                className="rounded-xl bg-navy-800 px-7 py-4 text-center text-lg font-bold text-white shadow-lg shadow-navy-800/20 transition hover:-translate-y-0.5 hover:bg-navy-900"
              >
                {t("ভর্তির তথ্য নাও")}
              </a>
              <a
                href="#courses"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-navy-800/15 bg-white px-7 py-4 text-lg font-semibold text-navy-800 transition hover:border-navy-800/40"
              >
                {t("কোর্সগুলো দেখো")} <ArrowDown className="h-5 w-5" />
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-5 gap-y-3 border-t border-line pt-6">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 font-semibold text-navy-800">
                  <Icon className="h-5 w-5 text-brand-amber" /> {t(text)}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-muted">
              <MapPin className="h-5 w-5 shrink-0 text-brand-amber" /> {t(site.addressShort)}
            </p>
          </div>
        </div>

        {/* Right — navy grid panel */}
        <div className="bg-grid relative flex items-center justify-center bg-navy-900 px-4 py-14 sm:px-6 lg:py-16">
          <span className="absolute left-8 top-8 text-2xl text-white/20" aria-hidden="true">+</span>
          <span className="absolute bottom-8 right-8 text-2xl text-white/20" aria-hidden="true">+</span>
          <CodePanel />
        </div>
      </div>
      <div className="brand-stripe" aria-hidden="true" />
    </section>
  );
}
