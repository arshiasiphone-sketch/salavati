import { createClient } from "next-sanity";

export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const sanityConfigured = Boolean(sanityProjectId && sanityProjectId !== "missing-project-id" && !sanityProjectId.startsWith("your-") && !sanityProjectId.includes("placeholder") && /^[a-z0-9-]{8,}$/.test(sanityProjectId));
export const sanityClient = sanityConfigured
  ? createClient({ projectId: sanityProjectId, dataset: sanityDataset, apiVersion: "2026-11-01", useCdn: !process.env.SANITY_API_READ_TOKEN, perspective: "published", token: process.env.SANITY_API_READ_TOKEN })
  : null;

export const postCardFields = `_id, title, "slug": slug.current, excerpt, publishedAt, updatedAt, featured, "cover": coverImage{asset->{_id, url, metadata{dimensions}}, alt}, "author": author->{name, "slug": slug.current}, "categories": categories[]->{title, "slug": slug.current}, "tags": tags[]->{title, "slug": slug.current}`;

export async function fetchPublishedPosts(start = 0, end = 12) {
  if (!sanityClient) return [];
  return sanityClient.fetch(`*[_type == "post" && defined(slug.current) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true] | order(publishedAt desc) [${start}...${end}] {${postCardFields}}`, {}, { next: { revalidate: 300, tags: ["blog-posts"] } });
}

export async function fetchPostBySlug(slug: string) {
  if (!sanityClient) return null;
  return sanityClient.fetch(`*[_type == "post" && slug.current == $slug && publishedAt <= now() && !(_id in path("drafts.**"))][0]{${postCardFields}, "body": body[]{..., _type == "image" => {"asset": asset->{url}}}, seoTitle, seoDescription, canonicalUrl, noIndex}`, { slug }, { next: { revalidate: 300, tags: ["blog-posts", `post-${slug}`] } });
}

export async function fetchPostCount() {
  if (!sanityClient) return 0;
  return sanityClient.fetch(`count(*[_type == "post" && defined(slug.current) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true])`, {}, { next: { revalidate: 300, tags: ["blog-posts"] } });
}

export async function fetchTaxonomy(type: "category" | "tag", slug: string, start = 0, end = 12) {
  if (!sanityClient) return null;
  const doc = await sanityClient.fetch(`*[_type == $type && slug.current == $slug][0]{title, description, seoTitle, seoDescription, "slug": slug.current}`, { type, slug }, { next: { revalidate: 300, tags: ["blog-taxonomy"] } });
  if (!doc) return null;
  const postsQuery = `*[_type == "post" && defined(slug.current) && references(*[_type == $type && slug.current == $slug]._id) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true] | order(publishedAt desc) [${start}...${end}] {${postCardFields}}`;
  const countQuery = `count(*[_type == "post" && defined(slug.current) && references(*[_type == $type && slug.current == $slug]._id) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true])`;
  const [posts, count] = await Promise.all([sanityClient.fetch(postsQuery, { type, slug }, { next: { revalidate: 300, tags: ["blog-posts", "blog-taxonomy"] } }), sanityClient.fetch(countQuery, { type, slug }, { next: { revalidate: 300, tags: ["blog-posts", "blog-taxonomy"] } })]);
  return { ...doc, posts, count };
}

export async function fetchSitemapEntries() {
  if (!sanityClient) return { posts: [], categories: [], tags: [] };
  const [posts, categories, tags] = await Promise.all([
    sanityClient.fetch(`*[_type == "post" && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true && defined(slug.current)]{ "slug": slug.current, canonicalUrl, "updatedAt": coalesce(updatedAt, publishedAt), "image": coverImage.asset->url }`, {}, { next: { revalidate: 300, tags: ["blog-posts"] } }),
    sanityClient.fetch(`*[_type == "category" && defined(slug.current) && count(*[_type == "post" && defined(slug.current) && references(^._id) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true]) > 0]{ "slug": slug.current }`, {}, { next: { revalidate: 300, tags: ["blog-taxonomy"] } }),
    sanityClient.fetch(`*[_type == "tag" && defined(slug.current) && count(*[_type == "post" && defined(slug.current) && references(^._id) && publishedAt <= now() && !(_id in path("drafts.**")) && noIndex != true]) > 0]{ "slug": slug.current }`, {}, { next: { revalidate: 300, tags: ["blog-taxonomy"] } }),
  ]);
  return { posts, categories, tags };
}
