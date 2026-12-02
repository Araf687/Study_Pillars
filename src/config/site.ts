/**
 * ─────────────────────────────────────────────────────────────
 *  STUDY PILLARS — সাইটের সব তথ্য এখানে
 *  ফোন, WhatsApp, ঠিকানা, ব্যাচের তথ্য ইত্যাদি শুধু এই ফাইলে বদলালেই
 *  পুরো ওয়েবসাইটে আপডেট হয়ে যাবে। খালি ("") রাখলে সাইটে [placeholder] দেখাবে।
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Study Pillars",
  url: "https://studypillars.com", // ডোমেইন ঠিক হলে বদলান

  slogan: "Building Strong Foundations.",
  headline: "ইংরেজি ও আইসিটিতে গড়ে তোলো মজবুত ভিত্তি",
  session: "এইচএসসি ২০২৬–২৭ শিক্ষাবর্ষ",
  tagline: "পড়বো শুধু পরীক্ষার জন্য নয়, বুঝবো বাস্তব জীবনের জন্য।",
  closingLine: "যেখানে শুধু পড়ানো হয় না, বোঝানো হয় বাস্তবতার আলোকে।",
  coreLine: "তুমি দুর্বল নও, হয়তো শেখার পদ্ধতিটাই তোমার জন্য সঠিক ছিল না।",

  // ── যোগাযোগ ──
  phone: "+8801518926694", // উদাহরণ: "01XXXXXXXXX"
  whatsapp: "8801518926694", // দেশের কোডসহ, + ছাড়া। উদাহরণ: "8801XXXXXXXXX"
  email: "",
  facebook: "https://www.facebook.com/profile.php?id=61597173749542", // https://facebook.com/...
  messenger: "https://m.me/61597173749542", // https://m.me/...
  youtube: "https://youtube.com/@studypillars", // https://youtube.com/@...

  // ── ঠিকানা ──
  addressShort: "মিরপুর ১৩, ঢাকা",
  addressLandmark: "হারম্যান মেইনার কলেজের কাছে", // না চাইলে "" করে দিন
  addressFull: "", // বাসা/রোড নম্বরসহ পূর্ণ ঠিকানা
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Hermann+Gmeiner+College+Mirpur+13+Dhaka",

  // ── ব্যাচের তথ্য (খালি থাকলে placeholder দেখাবে) ──
  batch: {
    name: "", // নতুন ব্যাচের নাম
    size: "", // উদাহরণ: "সর্বোচ্চ ২০ জন" (ব্রোশিওরে: ছোট ব্যাচ)
    daysPerWeek: "", // উদাহরণ: "সপ্তাহে ৩ দিন"
    duration: "", // উদাহরণ: "১ ঘণ্টা ৩০ মিনিট"
    admissionStart: "", // উদাহরণ: "১ জানুয়ারি ২০২৭"
    comboOffer: "", // ইংরেজি ও আইসিটি একসাথে নিলে বিশেষ সুবিধা — বিস্তারিত
    scholarship: "", // মেধাবী ও অসচ্ছল শিক্ষার্থীদের জন্য বিশেষ বিবেচনা — বিস্তারিত
  },

  // ── ফ্রি ডেমো ক্লাস আছে কি না ──
  freeDemoClass: false,

  // ── মেন্টর (ব্রোশিওরের মতো ৩ জন ICT, ২ জন English)। ছবি public/mentors/ ফোল্ডারে রাখুন ──
  // নাম খালি থাকলে সেই মেন্টর সাইটে দেখাবে না
  mentors: [
    { name: "Araf", role: "Senior Software Engineer", subject: "ICT", photo: "/mentors/araf.jpg" },
    { name: "Pias", role: "System Engineer", subject: "ICT", photo: "/mentors/pias.jpg" },
    { name: "Opu", role: "PLC Engineer", subject: "ICT", photo: "/mentors/opu.jpg" },
    { name: "Faisal", role: "Senior UI/UX Engineer", subject: "ICT", photo: "/mentors/faisal.jpg" },
    { name: "Ahmed Sayem", role: "", subject: "English", photo: "/mentors/sayem.jpg" },
    { name: "", role: "", subject: "English", photo: "" },
  ] as { name: string; role: string; subject: "ICT" | "English"; photo: string }[],
};

export const ph = (value: string, label: string) => value || `[${label}]`;

export const phoneLabel = ph(site.phone, "ফোন নম্বর");
export const telHref = site.phone ? `tel:${site.phone}` : "/#admission";

export function waHref(message?: string) {
  if (!site.whatsapp) return "/#admission";
  const q = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${q}`;
}

// "/#..." লিখলে ব্লগ পেজ থেকেও হোমপেজের সেকশনে ফিরে যাওয়া যায়
export const navLinks = [
  { href: "/#reality", label: "বই থেকে বাস্তবে" },
  { href: "/#courses", label: "কোর্স" },
  { href: "/#features", label: "বৈশিষ্ট্য" },
  { href: "/#mentors", label: "মেন্টর" },
  { href: "/#parents", label: "অভিভাবক" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
  { href: "/blog", label: "ব্লগ" },
];
