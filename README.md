# Study Pillars — Website (Next.js 15 + Tailwind CSS v4)

## চালানো
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## তথ্য বদলানো
সব তথ্য এক জায়গায়: `src/config/site.ts`
- ফোন, WhatsApp, Facebook, Messenger, YouTube লিংক
- পূর্ণ ঠিকানা, ব্যাচ সাইজ, সপ্তাহে ক্লাস, ক্লাসের সময়, ভর্তি শুরুর তারিখ
- `freeDemoClass: true` দিলে ফর্মে ডেমো ক্লাসের লাইন দেখাবে
- `teachers` — অনুমতি নিয়ে শিক্ষকদের নাম/ছবি যোগ করুন

খালি থাকলে সাইটে `[ফোন নম্বর]` ধরনের placeholder দেখাবে।

## ব্র্যান্ড কালার (লোগো, ব্রোশিওর ও ব্যানার থেকে নেওয়া)
`src/app/globals.css` → `@theme` ব্লক
| নাম | HEX | ব্যবহার |
|---|---|---|
| Navy | #152D51 | হেডিং, হেডার, মূল বাটন |
| Panel Navy | #0F2340 | কোড প্যানেল |
| Cream | #F5F3ED | সেকশন ব্যাকগ্রাউন্ড |
| Text Green | #2E7D4F | "মজবুত ভিত্তি", "বুঝে শেখো" |
| Leaf Green | #72B87B | লোগোর বাম পাতা |
| Sky | #8CCBEE | লোগোর ডান পাতা |
| Blue | #3D9FD6 | টর্চের হাতল |
| Red | #DB3D36 | "ভর্তি চলছে", CTA |
| Amber | #ECAD43 | হাইলাইট, আইকন |

## লোগো
`public/brand/logo-mark.png` (ব্যাকগ্রাউন্ড ছাড়া), `public/brand/og-logo.png` (শেয়ার ইমেজ), `src/app/icon.png` (favicon)।

## মেন্টর
`site.ts` → `mentors`-এ নাম, পদবি দিন; ছবি `public/mentors/`-এ রেখে `photo: "/mentors/name.jpg"` লিখুন।

## ভর্তি ফর্ম
ব্যাকএন্ড ছাড়াই কাজ করে — WhatsApp নম্বর দেওয়া থাকলে ফর্মের তথ্য নিয়ে WhatsApp মেসেজ খুলে যায়। পরে চাইলে API route / Google Sheet যোগ করা যাবে।

## ব্লগ ও অ্যাডমিন প্যানেল
- ব্লগ: `/blog`, প্রতিটি পোস্ট: `/blog/<slug>`
- অ্যাডমিন: `/admin` — পাসওয়ার্ড `.env.local` ফাইলের `ADMIN_PASSWORD`
- পোস্ট সেভ হয় `data/posts.json` ফাইলে (ব্যাকআপ রাখুন)
- ছবি/ভিডিও: Google Drive-এ ফাইল **Anyone with the link** করে শেয়ার দিয়ে লিংক পেস্ট করুন। YouTube লিংকও চলে।
- শুরুর নমুনা পোস্ট ("HTML শেখার সহজ উপায়") অ্যাডমিন থেকে মুছে দিতে পারেন।

## SEO
- সব SEO সেটিং: `src/lib/seo.ts` (টাইটেল, বর্ণনা, কিওয়ার্ড, প্রতিষ্ঠানের তথ্য)
- আপনা-আপনি তৈরি হয়: `/sitemap.xml` (ব্লগ পোস্টসহ), `/robots.txt` (`/admin` বন্ধ), `/manifest.webmanifest`, শেয়ার ইমেজ (`/opengraph-image`, `/blog/opengraph-image`)
- Structured data (Google): প্রতিষ্ঠান + লোকাল বিজনেস, কোর্স, FAQ, মেন্টর, ব্লগ পোস্ট, breadcrumb
- ডোমেইন: Vercel-এ নিজে থেকেই production ডোমেইন নেয়। অন্য কোথাও হলে `NEXT_PUBLIC_SITE_URL=https://আপনার-ডোমেইন` দিন।
- Google Search Console: HTML tag পদ্ধতির কোডটি `GOOGLE_SITE_VERIFICATION` env-এ দিন, তারপর সেখানে `sitemap.xml` সাবমিট করুন।
- ব্লগ পোস্টে কভার ছবি দিলে শেয়ার করার সময় সেটাই দেখায়।

## Deploy
ব্লগ পোস্ট JSON ফাইলে সেভ হয়, তাই এমন সার্ভারে চালাতে হবে যেখানে ফাইল লেখা যায় (VPS / Node.js হোস্টিং, `npm run build && npm start`)।
Vercel-এ ফাইল স্থায়ীভাবে সেভ হয় না — সেখানে নিতে চাইলে `src/lib/posts.ts`-এর read/write ডাটাবেসে বদলাতে হবে।
সার্ভারে `.env.local` (ADMIN_PASSWORD, SESSION_SECRET) অবশ্যই সেট করবেন।
