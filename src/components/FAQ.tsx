import { ChevronDown } from "lucide-react";
import { site, ph, phoneLabel } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export const faqs = [
  {
    q: "কোন কোন বিষয় পড়ানো হয়?",
    a: "এইচএসসি ইংরেজি (১ম ও ২য় পত্র) এবং এইচএসসি আইসিটি (৬টি অধ্যায়, প্র্যাকটিক্যালসহ)। HSC ১ম ও ২য় বর্ষ — দুই বর্ষের শিক্ষার্থীরাই ভর্তি হতে পারবে।",
  },
  {
    q: "আমি ICT / English-এ খুব দুর্বল, আগের পরীক্ষায় খারাপ করেছি। আমার জন্য কি এই কোর্স?",
    a: "অবশ্যই। আমরা বেসিক থেকে শুরু করি এবং কনসেপ্ট পরিষ্কার না হওয়া পর্যন্ত এগোই না। দুর্বলতা থাকা স্বাভাবিক — সঠিক পদ্ধতিতে সেটা কাটানো যায়।",
  },
  {
    q: "আগে কখনো Programming করিনি, বুঝতে পারব?",
    a: "পারবে। আমরা সিনট্যাক্স মুখস্থ না করিয়ে আগে লজিকটা বোঝাই — প্রতিদিনের উদাহরণ দিয়ে। লজিক বুঝলে কোড লেখা সহজ হয়ে যায়।",
  },
  {
    q: "কোচিং সেন্টার কোথায়?",
    a: `${site.addressShort}${site.addressLandmark ? `, ${site.addressLandmark}` : ""}। ${site.addressFull}`.trim(),
  },
  {
    q: "একটি ব্যাচে কতজন থাকে, সপ্তাহে কয় দিন ক্লাস?",
    a: `ব্যাচ সাইজ: ${ph(site.batch.size, "ব্যাচ সাইজ")}। ক্লাস: ${ph(site.batch.daysPerWeek, "সপ্তাহে কত দিন")}, প্রতি ক্লাস ${ph(site.batch.duration, "সময়")}।`,
  },
  {
    q: "ইংরেজি আর আইসিটি একসাথে নিলে কোনো সুবিধা আছে?",
    a: `হ্যাঁ, দুটো একসাথে নিলে বিশেষ সুবিধা আছে — ${ph(site.batch.comboOffer, "বিস্তারিত")}। মেধাবী ও অসচ্ছল শিক্ষার্থীদের জন্যও বিশেষ বিবেচনা আছে — ${ph(site.batch.scholarship, "বিস্তারিত")}।`,
  },
  {
    q: "আপনারা কি GPA-5 এর গ্যারান্টি দেন?",
    a: "না। কেউ সৎভাবে এমন গ্যারান্টি দিতে পারে না। আমরা নিশ্চিত করি পরিষ্কার পদ্ধতি, নিয়মিত প্র্যাকটিস ও গাইডেন্স — বাকিটা শিক্ষার্থী আর আমাদের যৌথ পরিশ্রম।",
  },
  {
    q: "ভর্তি হবো কীভাবে?",
    a: `নিচের ফর্মটি পূরণ করো, অথবা সরাসরি কল করো ${phoneLabel} নম্বরে। চাইলে সেন্টারে এসেও কথা বলতে পারো।`,
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="প্রশ্নোত্তর" title="তোমার মনে যা প্রশ্ন আছে" />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-white open:border-brand-blue/40 open:shadow-md" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-semibold text-navy-800 [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180 group-open:text-brand-blue" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
