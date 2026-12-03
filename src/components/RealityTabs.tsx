"use client";

import { useId, useState } from "react";
import { BookOpen, Globe, Database, Network, Terminal, Mail } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { useLanguage } from "./LanguageProvider";

type Item = {
  key: string;
  label: string;
  icon: typeof Globe;
  book: string;
  bookVisual: React.ReactNode;
  real: string;
  realVisual: React.ReactNode | ((translate: (text: string) => string) => React.ReactNode);
};

const Code = ({ children }: { children: React.ReactNode }) => (
  <pre className="overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-[13px] leading-6 text-brand-sky">{children}</pre>
);

const items: Item[] = [
  {
    key: "html",
    label: "HTML",
    icon: Globe,
    book: "HTML মানে কিছু ট্যাগ — <h1>, <p>, <a>, <table> — মুখস্থ করে পরীক্ষায় লেখা।",
    bookVisual: <Code>{"<h1>Heading</h1>\n<p>Paragraph</p>\n<a href=\"...\">Link</a>"}</Code>,
    real: "এই ট্যাগগুলো দিয়েই তৈরি হয় প্রতিটা ওয়েবসাইট — তুমি এই মুহূর্তে যে পেজটা দেখছো, সেটাও।",
    realVisual: (
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-sm">
        <div className="flex gap-1.5 border-b border-line bg-surface px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-brand-red" /><span className="h-2 w-2 rounded-full bg-brand-amber" /><span className="h-2 w-2 rounded-full bg-brand-green" />
        </div>
        <div className="space-y-2 p-4">
          <div className="h-4 w-2/3 rounded bg-navy-900" />
          <div className="h-2.5 w-full rounded bg-line" />
          <div className="h-2.5 w-5/6 rounded bg-line" />
          <div className="mt-3 inline-block rounded-md bg-brand-blue px-3 py-1 text-xs font-semibold text-white">Link →</div>
        </div>
      </div>
    ),
  },
  {
    key: "db",
    label: "Database",
    icon: Database,
    book: "টেবিল, রো, কলাম, Primary Key — বইয়ের একটা ডায়াগ্রাম আর কিছু সংজ্ঞা।",
    bookVisual: <Code>{"Student(ID, Name, Roll)\nPRIMARY KEY (ID)"}</Code>,
    real: "bKash-এর লেনদেন, ফেসবুকের পোস্ট, স্কুলের রেজাল্ট — সব তথ্য এভাবেই ডাটাবেসে জমা থাকে আর মুহূর্তে খুঁজে আনা হয়।",
    realVisual: (
      <div className="overflow-hidden rounded-xl border border-line bg-white text-sm shadow-sm">
        <div className="grid grid-cols-3 bg-navy-900 px-3 py-2 font-semibold text-white"><span>ID</span><span>Name</span><span>Result</span></div>
        {[["101", "রাফি", "A+"], ["102", "নাবিলা", "A"], ["103", "তানভীর", "A+"]].map((r) => (
          <div key={r[0]} className="grid grid-cols-3 border-t border-line px-3 py-2 text-ink"><span className="font-mono">{r[0]}</span><span>{r[1]}</span><span className="font-semibold text-brand-green">{r[2]}</span></div>
        ))}
      </div>
    ),
  },
  {
    key: "net",
    label: "Networking",
    icon: Network,
    book: "Topology-র নাম — Bus, Star, Ring, Mesh — আর তাদের সুবিধা-অসুবিধার তালিকা।",
    bookVisual: <Code>{"Star Topology:\n  সব ডিভাইস → একটি Hub/Switch"}</Code>,
    real: "তোমার বাসার Wi-Fi রাউটার ঠিক এই Star Topology-তেই ফোন, ল্যাপটপ, টিভিকে যুক্ত রাখে।",
    realVisual: (
      <svg viewBox="0 0 220 130" className="w-full rounded-xl border border-line bg-white p-2 shadow-sm" role="img" aria-label="Devices connected to a router">
        {[[40, 25], [180, 25], [30, 105], [190, 105]].map(([x, y], i) => (
          <line key={i} x1="110" y1="65" x2={x} y2={y} stroke="#5CC3EE" strokeWidth="2" strokeDasharray="4 4" />
        ))}
        <rect x="88" y="50" width="44" height="30" rx="7" fill="#0A1A36" />
        <text x="110" y="70" textAnchor="middle" fontSize="10" fill="#fff">Router</text>
        {[[40, 25, "📱"], [180, 25, "💻"], [30, 105, "📺"], [190, 105, "🖨️"]].map(([x, y, e]) => (
          <g key={String(e)}>
            <circle cx={x as number} cy={y as number} r="16" fill="#E8F6FD" stroke="#1F6FE0" />
            <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize="14">{e}</text>
          </g>
        ))}
      </svg>
    ),
  },
  {
    key: "prog",
    label: "Programming",
    icon: Terminal,
    book: "if-else, loop-এর সিনট্যাক্স মুখস্থ, আর কিছু প্রোগ্রাম হুবহু লিখে আসা।",
    bookVisual: <Code>{"if (marks >= 80)\n    printf(\"A+\");"}</Code>,
    real: "রেজাল্ট দেখার সাইটে তোমার নম্বর থেকে গ্রেড বের করে ঠিক এই লজিক — লজিক বুঝলে যেকোনো প্রোগ্রাম নিজেই লিখতে পারবে।",
    realVisual: (translate) => (
      <div className="rounded-xl border border-line bg-white p-4 shadow-sm">
        <p className="text-sm text-muted">{translate("নম্বর দাও")}</p>
        <div className="mt-1 rounded-lg border border-line px-3 py-2 font-mono">86</div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-brand-green-soft px-3 py-2">
          <span className="text-sm text-muted">{translate("গ্রেড")}</span>
          <span className="text-lg font-bold text-brand-green">A+</span>
        </div>
      </div>
    ),
  },
  {
    key: "eng",
    label: "English",
    icon: Mail,
    book: "Tense-এর ১২টা রুল, Right form of verbs, আর মুখস্থ করা Paragraph।",
    bookVisual: <Code>{"Present Perfect:\nSub + have/has + V3"}</Code>,
    real: "একটা প্রফেশনাল ইমেইল, ভার্সিটির ভাইভা বা চাকরির ইন্টারভিউ — সঠিক Tense আর শব্দ দিয়ে নিজের কথা আত্মবিশ্বাসের সাথে বলা।",
    realVisual: (
      <div className="rounded-xl border border-line bg-white p-4 text-sm shadow-sm">
        <p className="text-muted">To: admission@university.edu</p>
        <p className="mt-1 font-semibold text-navy-800">Subject: Application for Admission</p>
        <p className="mt-2 leading-relaxed text-ink">
          I <mark className="rounded bg-brand-amber-soft px-1">have completed</mark> my HSC and I am writing to apply for…
        </p>
      </div>
    ),
  },
];

export function RealityTabs() {
  const [active, setActive] = useState(0);
  const id = useId();
  const item = items[active];
  const { t: translate } = useLanguage();

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") setActive((a) => (a + 1) % items.length);
    if (e.key === "ArrowLeft") setActive((a) => (a - 1 + items.length) % items.length);
  };

  return (
    <section id="reality" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={translate("Study Pillars-এর পার্থক্য")}
          title={<>{translate("বই থেকে")} <span className="text-brand-green">{translate("বাস্তবে")}</span></>}
          sub={translate("যা পড়ছো, সেটা বাস্তবে কোথায় কাজে লাগে — এটা জানলে পড়াটা আর মুখস্থ থাকে না, বোঝা হয়ে যায়। একটা বিষয় বেছে নিয়ে দেখো।")}
        />

        <div role="tablist" aria-label={translate("বিষয় বেছে নাও")} onKeyDown={onKey} className="mx-auto mt-10 flex max-w-3xl gap-2 overflow-x-auto pb-2 sm:justify-center">
          {items.map((it, i) => {
            const Icon = it.icon;
            const selected = i === active;
            return (
              <button
                key={it.key}
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 font-semibold transition ${
                  selected ? "bg-navy-800 text-white shadow-lg" : "bg-white text-navy-800 hover:bg-brand-sky-soft"
                }`}
              >
                <Icon className="h-4 w-4" /> {translate(it.label)}
              </button>
            );
          })}
        </div>

        <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} key={item.key} className="animate-reveal mt-8 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <p className="flex items-center gap-2 font-bold text-muted"><BookOpen className="h-5 w-5" /> {translate("বইয়ে যা পড়ো")}</p>
            <p className="mt-3 text-lg leading-relaxed text-ink">{translate(item.book)}</p>
              <div className="mt-5">
              {item.key === "net" ? <Code>{translate("Star Topology:\n  সব ডিভাইস → একটি Hub/Switch")}</Code> : item.bookVisual}
              </div>
          </div>

          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="grid h-12 w-12 rotate-90 place-items-center rounded-full bg-brand-amber text-xl font-bold text-navy-950 shadow-lg md:rotate-0">→</span>
          </div>

          <div className="rounded-3xl border-2 border-brand-green/30 bg-brand-green-soft p-6 sm:p-8">
            <p className="flex items-center gap-2 font-bold text-brand-green"><Globe className="h-5 w-5" /> {translate("বাস্তবে যা হয়")}</p>
            <p className="mt-3 text-lg leading-relaxed text-ink">{translate(item.real)}</p>
            <div className="mt-5">
              {typeof item.realVisual === "function" ? item.realVisual(translate) : item.realVisual}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
