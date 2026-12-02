import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/posts";
import { absUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const latest = posts[0]?.updatedAt;

  return [
    { url: absUrl("/"), lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: absUrl("/blog"), lastModified: latest ? new Date(latest) : new Date(), changeFrequency: "daily", priority: 0.8 },
    ...posts.map((p) => ({
      url: absUrl(`/blog/${encodeURIComponent(p.slug)}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: p.featured ? 0.75 : 0.6,
      ...(p.cover ? { images: [p.cover] } : {}),
    })),
  ];
}
