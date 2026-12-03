"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, phoneLabel, telHref } from "@/config/site";
import { useLanguage } from "./LanguageProvider";

export function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/95 shadow-[0_4px_20px_rgba(21,45,81,0.08)] backdrop-blur" : "bg-surface/80 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6" aria-label={t("মূল মেনু")}>
        <a href="/#top" aria-label={`Study Pillars — ${t("হোম")}`}>
          <Logo slogan />
        </a>

        <ul className="hidden items-center lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="whitespace-nowrap rounded-lg px-2.5 py-2 text-[15px] font-medium text-navy-800/80 xl:px-3 transition hover:bg-navy-800/5 hover:text-navy-800">
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-lg border border-line px-3 py-2 text-sm font-bold text-navy-800 transition hover:bg-surface"
            aria-label={language === "en" ? "Switch language to Bangla" : "Switch language to English"}
          >
            {language === "en" ? "বাংলা" : "English"}
          </button>
          <a href={telHref} className="hidden items-center gap-2 text-[15px] font-semibold text-navy-800 xl:flex">
            <Phone className="h-4 w-4 text-brand-red" />
            {phoneLabel}
          </a>
          {/* Admission open button hidden
          <a href="/#admission" className="whitespace-nowrap rounded-xl bg-brand-red px-5 py-2.5 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-red/30">
            {t("ভর্তি চলছে")}
          </a>
          */}
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-xl text-navy-800 hover:bg-navy-800/5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t("মেনু বন্ধ করুন") : t("মেনু খুলুন")}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white px-4 pb-10 pt-4 lg:hidden">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3.5 text-lg font-medium text-navy-800 hover:bg-surface">
                  {t(l.label)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="rounded-xl border border-line py-3.5 text-center text-lg font-bold text-navy-800"
              aria-label={language === "en" ? "Switch language to Bangla" : "Switch language to English"}
            >
              {language === "en" ? "বাংলা" : "English"}
            </button>
            <a href="/#admission" onClick={() => setOpen(false)} className="rounded-xl bg-brand-red py-3.5 text-center text-lg font-bold text-white">
              {t("ভর্তির তথ্য নাও")}
            </a>
            <a href={telHref} className="flex items-center justify-center gap-2 rounded-xl border border-line py-3.5 text-lg font-semibold text-navy-800">
              <Phone className="h-5 w-5 text-brand-red" /> {t("কল করো:")} {phoneLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
