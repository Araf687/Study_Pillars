/** @type {import("next").NextConfig} */
export default {
  // ব্লগের পোস্ট data/posts.json থেকে পড়া হয় — Vercel-এর বিল্ডে ফাইলটি যেন সাথে যায়
  outputFileTracingIncludes: {
    "/**": ["./data/posts.json"],
  },
};
