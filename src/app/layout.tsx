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
import { LanguageProvider, SkipLink } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Study Pillars — HSC English & ICT Coaching in Mirpur, Dhaka", template: `%s | ${site.name}` },
  description: "Build a strong foundation in HSC English and ICT with concept-based classes and practical examples. Study Pillars, Mirpur 13, Dhaka.",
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
    locale: "en_US",
    url: "/",
    title: "Study Pillars — Build a strong foundation in English & ICT",
    description: "HSC English & ICT coaching in Mirpur 13, Dhaka. Learn with real-world examples from industry engineers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study Pillars — HSC English & ICT Coaching, Mirpur 13",
    description: "Learn HSC ICT and English through real-world examples from industry engineers.",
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
    <html lang="en">
      <body className="font-display bg-white text-ink antialiased">
        <LanguageProvider>
          <SkipLink />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
