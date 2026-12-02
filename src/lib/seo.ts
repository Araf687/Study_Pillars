import { site } from "@/config/site";

/**
 * সাইটের আসল ঠিকানা (canonical URL, sitemap, শেয়ার ইমেজের জন্য)।
 * ক্রম: NEXT_PUBLIC_SITE_URL → Vercel-এর production ডোমেইন → site.ts-এর url
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  site.url
).replace(/\/$/, "");

export const absUrl = (path = "/") => (/^https?:/.test(path) ? path : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`);

export const seo = {
  titleDefault: "Study Pillars | HSC English ও ICT কোচিং — মিরপুর ১৩, ঢাকা",
  description:
    "মিরপুর ১৩-তে HSC English ও ICT কোচিং। ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়ারদের কাছে HSC ICT (C প্রোগ্রামিং, HTML, ডেটাবেজ, নেটওয়ার্কিং) আর বেসিক থেকে ধাপে ধাপে HSC English। ছোট ব্যাচ, বাস্তব উদাহরণ দিয়ে বুঝে শেখা।",
  keywords: [
    "Study Pillars",
    "স্টাডি পিলার্স",
    "HSC ICT coaching",
    "HSC English coaching",
    "HSC ICT coaching Mirpur",
    "HSC English coaching Mirpur",
    "coaching center Mirpur 13",
    "Mirpur coaching",
    "ICT private tutor Dhaka",
    "HSC ICT C programming",
    "HSC ICT HTML",
    "এইচএসসি আইসিটি কোচিং",
    "এইচএসসি ইংরেজি কোচিং",
    "মিরপুর কোচিং সেন্টার",
    "মিরপুর ১৩ কোচিং",
    "আইসিটি প্রাইভেট মিরপুর",
    "ইংরেজি প্রাইভেট মিরপুর",
    "এইচএসসি আইসিটি সি প্রোগ্রামিং",
  ],
  locality: "Mirpur 13",
  region: "Dhaka",
  postalCode: "1216",
};

export const sameAs = [site.facebook, site.youtube].filter(Boolean);

export const orgId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

/** প্রতিষ্ঠানের তথ্য — Google-এর Knowledge Panel ও লোকাল সার্চের জন্য */
export function organizationLd() {
  return {
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": orgId,
    name: site.name,
    alternateName: "স্টাডি পিলার্স",
    slogan: site.slogan,
    description: seo.description,
    url: siteUrl,
    logo: { "@type": "ImageObject", url: absUrl("/brand/og-logo.png"), width: 2048, height: 2048 },
    image: absUrl("/opengraph-image"),
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: [site.addressFull, site.addressLandmark ? "Near Hermann Gmeiner College" : ""].filter(Boolean).join(", ") || undefined,
      addressLocality: seo.locality,
      addressRegion: seo.region,
      postalCode: seo.postalCode,
      addressCountry: "BD",
    },
    hasMap: site.mapLink,
    areaServed: ["Mirpur", "Dhaka"],
    priceRange: "৳৳",
    knowsLanguage: ["bn", "en"],
    sameAs,
    ...(site.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: site.phone,
            contactType: "admissions",
            areaServed: "BD",
            availableLanguage: ["Bengali", "English"],
          },
        }
      : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absUrl(it.path) })),
  };
}

/** JSON-LD স্ক্রিপ্টে নিরাপদে বসানোর জন্য */
export function ldJson(data: object) {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
}
