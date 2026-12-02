import type { Metadata, Viewport } from "next";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Study Pillars | HSC English ও ICT কোচিং — মিরপুর, ঢাকা",
  description:
    "ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়ারদের কাছে HSC ICT, আর বেসিক থেকে ধাপে ধাপে HSC English। বইয়ের কনসেপ্ট বাস্তবে কীভাবে কাজ করে — সেটা দেখিয়ে শেখায় Study Pillars।",
  keywords: ["HSC ICT coaching", "HSC English coaching", "Mirpur coaching", "Study Pillars", "এইচএসসি আইসিটি কোচিং", "মিরপুর কোচিং"],
  openGraph: {
    title: "Study Pillars — ইংরেজি ও আইসিটিতে গড়ে তোলো মজবুত ভিত্তি",
    description: "HSC English & ICT — মিরপুর ১০ ও মিরপুর ১৪-এর মাঝে, ঢাকা। Building Strong Foundations.",
    locale: "bn_BD",
    type: "website",
    images: [{ url: "/brand/og-logo.png", width: 2048, height: 2048, alt: "Study Pillars" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#152d51",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className="font-bangla bg-white text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-amber focus:px-4 focus:py-2 focus:text-navy-950"
        >
          মূল অংশে যান
        </a>
        {children}
      </body>
    </html>
  );
}
