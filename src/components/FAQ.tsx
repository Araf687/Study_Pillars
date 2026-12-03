"use client";

import { ChevronDown } from "lucide-react";
import { site, ph, phoneLabel } from "@/config/site";
import { faqs } from "@/config/faqs";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

export function FAQ() {
  const { language, t: translate } = useLanguage();
  const answersEn = [
    "HSC English (Papers 1 & 2) and HSC ICT (all 6 chapters, including practicals). Students in both HSC years can enroll.",
    "Absolutely. We start with the basics and make sure concepts are clear before moving on. Gaps are normal and can be overcome with the right approach.",
    "Yes. We explain the logic with everyday examples before teaching syntax. Once you understand the logic, writing code becomes easier.",
    `${translate(site.addressShort)}${site.addressLandmark ? `, ${translate(site.addressLandmark)}` : ""}. ${site.addressFull}`,
    `Batch size: ${translate(ph(site.batch.size, "ব্যাচ সাইজ"))}. Classes: ${translate(ph(site.batch.daysPerWeek, "সপ্তাহে কত দিন"))}, ${translate(ph(site.batch.duration, "সময়"))} each.`,
    `Yes, there are special benefits when you enroll in both — ${translate(ph(site.batch.comboOffer, "বিস্তারিত"))}. Scholarships are also considered — ${translate(ph(site.batch.scholarship, "বিস্তারিত"))}.`,
    "No. No one can honestly guarantee that. We provide a clear plan, regular practice, and guidance—the rest depends on our shared effort.",
    `Fill out the form below or call ${phoneLabel}. You can also visit the center to talk with us.`,
  ];
  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={translate("প্রশ্নোত্তর")} title={translate("তোমার মনে যা প্রশ্ন আছে")} />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white open:border-brand-blue/40 open:shadow-md" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                {translate(f.q)}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180 group-open:text-brand-blue" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{language === "en" ? answersEn[i] : f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
