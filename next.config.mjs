/** @type {import("next").NextConfig} */
export default {
  poweredByHeader: false,
  // সার্ভার ফাংশনের সাথে এই ফাইলগুলো যেন Vercel-এ যায়:
  // ব্লগ পোস্ট (data/posts.json), শেয়ার ইমেজের ফন্ট ও লোগো
  outputFileTracingIncludes: {
    "/**": [
      "./data/posts.json",
      "./public/brand/logo-mark.png",
      "./node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff",
      "./node_modules/@fontsource/poppins/files/poppins-latin-700-normal.woff",
    ],
  },
};
