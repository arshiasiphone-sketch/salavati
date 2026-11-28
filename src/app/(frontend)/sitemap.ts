import type { MetadataRoute } from "next";
import { fetchSitemapEntries } from "@/lib/cms";
import { getSiteOrigin } from "@/lib/site";
import { resolveCanonical } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();
  if (!origin || process.env.VERCEL_ENV === "preview") return [];
  const entries = await fetchSitemapEntries();
  return [
    { url: origin, changeFrequency: "monthly", priority: 1 },
    { url: `${origin}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...entries.posts.map((post: { slug: string; canonicalUrl?: string; updatedAt?: string; image?: string }) => ({ url: new URL(resolveCanonical(post.canonicalUrl, `/blog/${post.slug}`), origin).href, lastModified: post.updatedAt ? new Date(post.updatedAt) : undefined, changeFrequency: "monthly" as const, priority: 0.7, images: post.image ? [post.image] : undefined })),
    ...entries.categories.map((category: { slug: string }) => ({ url: `${origin}/blog/category/${category.slug}`, changeFrequency: "weekly" as const, priority: 0.5 })),
    ...entries.tags.map((tag: { slug: string }) => ({ url: `${origin}/blog/tag/${tag.slug}`, changeFrequency: "weekly" as const, priority: 0.4 })),
  ];
}
