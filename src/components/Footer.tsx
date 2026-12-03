"use client";

import { Phone, MessageCircle, MapPin } from "lucide-react";
import { site, navLinks, phoneLabel, telHref, waHref } from "@/config/site";
import { Logo } from "./Logo";
import { YoutubeIcon, FacebookIcon } from "./BrandIcons";
import { useLanguage } from "./LanguageProvider";

export function Footer() {
  const { t: translate } = useLanguage();
  return (
    <footer className="bg-navy-800 text-white">
      <div className="bg-grid">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6">
          <div className="rounded-3xl border border-white/10 bg-navy-900 px-6 py-10 text-center sm:px-12">
            <p className="text-base font-semibold text-brand-amber">{translate("মিরপুরে আমাদের ক্যাম্পাসে এসে সরাসরি কথা বলো")}</p>
            <p className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
              {translate("তোমার ভবিষ্যতের ভিত্তি গড়ার প্রথম ধাপ")} <span className="text-brand-leaf">{translate("এখানেই।")}</span>
            </p>
            <a href="/#admission" className="mt-6 inline-block rounded-xl bg-brand-red px-8 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5">
              {translate("আজই ভর্তির তথ্য নাও")}
            </a>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <div>
              <Logo light slogan />
              <p className="mt-4 leading-relaxed text-white/65">
                HSC English &amp; ICT
                <br />
                {translate(site.addressShort)}
              </p>
              <p className="mt-3 text-sm text-white/50">{translate(site.closingLine)}</p>
            </div>
            <nav aria-label={translate("ফুটার মেনু")}>
              <p className="font-bold">{translate("দ্রুত লিংক")}</p>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-white/65 hover:text-white">{translate(l.label)}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-bold">{translate("যোগাযোগ")}</p>
              <a href={telHref} className="mt-4 block font-display text-3xl font-bold tracking-tight hover:text-brand-amber">
                {phoneLabel}
              </a>
              <ul className="mt-4 space-y-3 text-white/70">
                <li><a href={waHref()} className="flex items-center gap-2 hover:text-white"><MessageCircle className="h-4 w-4 text-brand-amber" /> WhatsApp</a></li>
                <li><a href={site.facebook || "#"} className="flex items-center gap-2 hover:text-white"><FacebookIcon className="h-4 w-4 text-brand-amber" /> {translate("ফেসবুক পেজ")}</a></li>
                <li><a href={site.youtube || "#"} className="flex items-center gap-2 hover:text-white"><YoutubeIcon className="h-4 w-4 text-brand-amber" /> {translate("YouTube চ্যানেল")}</a></li>
                <li className="flex items-start gap-2"><MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-amber" /> {translate(site.addressShort)}</li>
              </ul>
            </div>
          </div>

          <p className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/45">
            © {new Date().getFullYear()} Study Pillars. {translate("সর্বস্বত্ব সংরক্ষিত।")}
          </p>
        </div>
      </div>
      <div className="brand-stripe mb-[76px] md:mb-0" aria-hidden="true" />
    </footer>
  );
}

export function MobileBar() {
  const { language, t: translate } = useLanguage();
  const whatsappMessage =
    language === "en"
      ? "Hello, I would like to know more about Study Pillars."
      : "আসসালামু আলাইকুম, Study Pillars সম্পর্কে জানতে চাই।";
  return (
    <nav aria-label={translate("দ্রুত যোগাযোগ")} className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(21,45,81,0.08)] backdrop-blur md:hidden">
      <div className="grid grid-cols-[1fr_1fr_1.4fr] gap-2">
        <a href={telHref} className="flex flex-col items-center rounded-xl py-1.5 text-xs font-semibold text-navy-800">
          <Phone className="h-5 w-5 text-brand-blue-deep" /> {translate("কল")}
        </a>
        <a href={waHref(whatsappMessage)} className="flex flex-col items-center rounded-xl py-1.5 text-xs font-semibold text-navy-800">
          <MessageCircle className="h-5 w-5 text-[#25D366]" /> WhatsApp
        </a>
        <a href="/#admission" className="grid place-items-center rounded-xl bg-brand-red font-bold text-white">
          {translate("ভর্তি চলছে")}
        </a>
      </div>
    </nav>
  );
}
