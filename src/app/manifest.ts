import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { seo } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Study Pillars — HSC English ও ICT কোচিং",
    short_name: site.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3ed",
    theme_color: "#152d51",
    lang: "bn",
    categories: ["education"],
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/og-logo.png", sizes: "2048x2048", type: "image/png", purpose: "any" },
    ],
  };
}
