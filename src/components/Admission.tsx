"use client";

import { useEffect, useState } from "react";
import { MapPin, Phone, MessageCircle, CheckCircle2, Send } from "lucide-react";
import { FacebookIcon as Facebook } from "./BrandIcons";
import { site, phoneLabel, telHref, waHref } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

type Subject = "ICT" | "English" | "দুটোই";

const toEnDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

export function Admission() {
  const [subject, setSubject] = useState<Subject>("ICT");
  const [year, setYear] = useState("HSC ১ম বর্ষ");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const h = (e: Event) => setSubject((e as CustomEvent<Subject>).detail);
    window.addEventListener("sp:subject", h);
    return () => window.removeEventListener("sp:subject", h);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = toEnDigits(phone).replace(/[\s-]/g, "");
    if (!name.trim()) return setError("তোমার নাম লেখো।");
    if (!BD_PHONE.test(p)) return setError("সঠিক মোবাইল নম্বর দাও (যেমন: 017XXXXXXXX)।");
    setError("");

    const msg = `আসসালামু আলাইকুম, Study Pillars।\nআমি ভর্তির তথ্য জানতে চাই।\nনাম: ${name}\nমোবাইল: ${p}\nবর্ষ: ${year}\nবিষয়: ${subject}`;
    if (site.whatsapp) window.open(waHref(msg), "_blank", "noopener");
    setDone(true);
  };

  const chip = (active: boolean) =>
    `rounded-xl border-2 px-4 py-3 font-semibold transition ${
      active ? "border-brand-blue bg-brand-blue-soft text-brand-blue" : "border-line text-ink hover:border-brand-sky"
    }`;

  return (
    <section id="admission" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="ভর্তি ও যোগাযোগ"
          title="শুরু করতে চাও? আমাদের জানাও"
          sub={`নাম আর নম্বর দাও — আমরা যোগাযোগ করে ব্যাচ, সময় ও ভর্তির সব তথ্য জানিয়ে দেব।${site.freeDemoClass ? " চাইলে আগে একটা ফ্রি ডেমো ক্লাসও করতে পারো।" : ""}`}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-9">
            {done ? (
              <div className="animate-reveal flex min-h-[380px] flex-col items-center justify-center text-center" role="status">
                <CheckCircle2 className="h-16 w-16 text-brand-green" />
                <h3 className="mt-4 text-2xl font-bold text-navy-800">ধন্যবাদ, {name}!</h3>
                <p className="mt-2 max-w-sm text-muted">
                  {site.whatsapp
                    ? "WhatsApp-এ মেসেজটা পাঠিয়ে দাও — আমরা দ্রুত উত্তর দেব।"
                    : `আরও দ্রুত জানতে সরাসরি কল করো: ${phoneLabel}`}
                </p>
                <button onClick={() => setDone(false)} className="mt-6 font-semibold text-brand-blue underline underline-offset-4">
                  আবার পূরণ করো
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="space-y-6">
                <fieldset>
                  <legend className="mb-2 font-semibold text-navy-800">কোন বিষয়?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {(["ICT", "English", "দুটোই"] as Subject[]).map((s) => (
                      <button type="button" key={s} onClick={() => setSubject(s)} aria-pressed={subject === s} className={chip(subject === s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 font-semibold text-navy-800">কোন বর্ষে পড়ো?</legend>
                  <div className="grid grid-cols-2 gap-2">
                    {["HSC ১ম বর্ষ", "HSC ২য় বর্ষ"].map((y) => (
                      <button type="button" key={y} onClick={() => setYear(y)} aria-pressed={year === y} className={chip(year === y)}>
                        {y}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block font-semibold text-navy-800">তোমার নাম</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoComplete="name"
                      placeholder="যেমন: রাফি আহমেদ"
                      className="w-full rounded-xl border-2 border-line px-4 py-3 text-lg outline-none transition focus:border-brand-blue"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block font-semibold text-navy-800">মোবাইল নম্বর</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border-2 border-line px-4 py-3 text-lg outline-none transition focus:border-brand-blue"
                    />
                  </label>
                </div>

                {error && (
                  <p className="rounded-xl bg-brand-red/10 px-4 py-3 font-medium text-brand-red" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red py-4 text-lg font-bold text-white shadow-lg shadow-brand-red/25 transition hover:-translate-y-0.5"
                >
                  <Send className="h-5 w-5" /> ভর্তির তথ্য চাই
                </button>
                <p className="text-center text-sm text-muted">তোমার তথ্য শুধু ভর্তি-সংক্রান্ত যোগাযোগের জন্য ব্যবহার করা হবে।</p>
              </form>
            )}
          </div>

          <div className="space-y-4">
            <a href={telHref} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand-blue">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-800 text-white"><Phone className="h-6 w-6" /></span>
              <span>
                <span className="block text-sm text-muted">সরাসরি কল</span>
                <span className="text-lg font-bold text-navy-800">{phoneLabel}</span>
              </span>
            </a>
            <a href={waHref("আসসালামু আলাইকুম, Study Pillars সম্পর্কে জানতে চাই।")} target={site.whatsapp ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-brand-green">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#25D366] text-white"><MessageCircle className="h-6 w-6" /></span>
              <span>
                <span className="block text-sm text-muted">WhatsApp</span>
                <span className="text-lg font-bold text-navy-800">{site.whatsapp ? "মেসেজ পাঠাও" : "[WhatsApp নম্বর]"}</span>
              </span>
            </a>
            <a href={site.messenger || site.facebook || "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-[#1877F2]">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#1877F2] text-white"><Facebook className="h-6 w-6" /></span>
              <span>
                <span className="block text-sm text-muted">Facebook / Messenger</span>
                <span className="text-lg font-bold text-navy-800">{site.facebook ? "পেজে মেসেজ দাও" : "[Facebook পেজ]"}</span>
              </span>
            </a>
            <div className="rounded-2xl bg-navy-800 p-6 text-white">
              <p className="flex items-center gap-2 font-bold"><MapPin className="h-5 w-5 text-brand-red" /> আমাদের ঠিকানা</p>
              <p className="mt-2 text-lg">{site.addressShort}</p>
              {site.addressLandmark && <p className="text-white/70">{site.addressLandmark}</p>}
              <p className="text-white/70">{site.addressFull || "[পূর্ণ ঠিকানা]"}</p>
              <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-lg bg-white/10 px-4 py-2 font-semibold text-brand-amber hover:bg-white/15">
                Google Map-এ দেখো →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
