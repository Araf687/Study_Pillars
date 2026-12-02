import type { Metadata, Viewport } from "next";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { site } from "@/config/site";
import { seo, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.titleDefault, template: `%s | ${site.name}` },
  description: seo.description,
  keywords: seo.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "bn_BD",
    url: "/",
    title: "Study Pillars — ইংরেজি ও আইসিটিতে গড়ে তোলো মজবুত ভিত্তি",
    description: "HSC English & ICT কোচিং — মিরপুর ১৩, ঢাকা। ইন্ডাস্ট্রির ইঞ্জিনিয়ারদের কাছে বাস্তব উদাহরণ দিয়ে বুঝে শেখো।",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study Pillars — HSC English ও ICT কোচিং, মিরপুর ১৩",
    description: "ইন্ডাস্ট্রির ইঞ্জিনিয়ারদের কাছে বাস্তব উদাহরণ দিয়ে HSC ICT ও English শেখো।",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/icon.png", apple: "/brand/logo-mark.png" },
  // Google Search Console / Bing যাচাইয়ের কোড — Vercel-এর Environment Variables-এ দিন
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  other: { "geo.region": "BD-13", "geo.placename": "Mirpur 13, Dhaka" },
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
