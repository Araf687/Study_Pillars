/* eslint-disable @next/next/no-img-element */
import { Code2, Globe, Network, Server, Cpu, Puzzle, UserRound } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

const ictAreas = [
  { icon: Code2, t: "Software Development" },
  { icon: Globe, t: "Web Application" },
  { icon: Network, t: "Networking" },
  { icon: Server, t: "IT Systems" },
  { icon: Cpu, t: "Software Engineering" },
  { icon: Puzzle, t: "Practical Tech Solutions" },
];

export function Teachers() {
  return (
    <section id="mentors" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="আমাদের মেন্টর"
          title="ক্লাসরুমে ইন্ডাস্ট্রির অভিজ্ঞতা"
          sub="আমাদের আইসিটি মেন্টররা বর্তমানে প্রযুক্তি খাতে কাজ করছেন। তাই বইয়ের প্রতিটা অধ্যায় বাস্তবে কোথায় ব্যবহার হয় — সেটা তারা নিজের কাজ থেকেই দেখাতে পারেন।"
        />

        <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {site.mentors.map((m, i) => (
            <li key={i} className="rounded-2xl border border-line bg-surface/50 p-5 text-center">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="mx-auto h-24 w-24 rounded-full border-4 border-white object-cover shadow" />
              ) : (
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-line bg-[#ebe7de] text-muted">
                  <UserRound className="h-10 w-10" />
                </div>
              )}
              <p className="mt-4 text-lg font-bold text-navy-800">{m.name || "[মেন্টরের নাম]"}</p>
              <p className="text-sm text-muted">{m.role || "[পদবি]"}</p>
              <span
                className={`mt-3 inline-block rounded-full border-2 px-4 py-0.5 font-display text-sm font-semibold ${
                  m.subject === "ICT" ? "border-brand-green text-brand-green" : "border-brand-blue-deep text-brand-blue-deep"
                }`}
              >
                {m.subject}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-3xl bg-navy-800 p-7 text-white sm:p-9">
          <p className="font-bold text-brand-amber">আইসিটি মেন্টরদের কাজের ক্ষেত্র</p>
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
