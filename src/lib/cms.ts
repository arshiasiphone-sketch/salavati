import { getPayload } from "payload";
import config from "@payload-config";

// Compatibility facade: the existing public blog pages keep their data shape,
// while content is now stored and edited in the Persian Payload CMS.
const runningOnVercel = process.env.VERCEL === "1";
const databaseURL = process.env.DATABASE_URL || process.env.STDATA_DATABASE_URL;
export const cmsConfigured = Boolean(process.env.PAYLOAD_SECRET) && (!runningOnVercel || Boolean(databaseURL?.startsWith("postgres")));

let payloadPromise: ReturnType<typeof getPayload> | undefined;
const cms = () => (payloadPromise ??= getPayload({ config }));

// Payload's Local API documents vary by collection and relationship depth.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type CmsDoc = Record<string, any>;
const toSlug = (doc: CmsDoc) => String(doc.slug || "");
const relation = (value: unknown): CmsDoc | null => value && typeof value === "object" ? value as CmsDoc : null;
const relationArray = (value: unknown): CmsDoc[] => Array.isArray(value) ? value.map(relation).filter(Boolean) as CmsDoc[] : [];
const dateValue = (value: unknown, fallback?: unknown) => value ? new Date(String(value)).toISOString() : fallback ? new Date(String(fallback)).toISOString() : new Date(0).toISOString();

function mapTaxonomy(value: unknown) {
  return relationArray(value).map((doc) => ({ title: String(doc.title || ""), slug: toSlug(doc) }));
}

function mapCover(value: unknown) {
  const cover = relation(value);
  if (!cover) return null;
  const url = cover.url ? String(cover.url) : cover.filename ? `/media/${cover.filename}` : undefined;
  return {
    asset: url ? { url, metadata: { dimensions: { width: Number(cover.width) || 1600, height: Number(cover.height) || 900 } } } : undefined,
    alt: String(cover.alt || ""),
  };
}

function lexicalToPortable(value: unknown): unknown[] {
  const root = relation(value)?.root;
  const nodes = Array.isArray(root?.children) ? root.children as CmsDoc[] : [];
  const result: unknown[] = [];
  let linkCounter = 0;

  const textChildren = (node: CmsDoc, inherited: string[] = [], markDefs: CmsDoc[] = []): CmsDoc[] => {
    if (node.type === "text") {
      const marks = [...inherited];
      const format = Number(node.format || 0);
      if (format & 1) marks.push("strong");
      if (format & 2) marks.push("em");
      if (format & 8) marks.push("underline");
      if (format & 16) marks.push("code");
      return [{ _type: "span", text: String(node.text || ""), marks: [...new Set(marks)] }];
    }
    if (node.type === "link" || node.type === "autolink") {
      const key = `link-${linkCounter++}`;
      markDefs.push({ _key: key, _type: "link", href: String(node.fields?.url || node.url || ""), blank: Boolean(node.fields?.newTab) });
      const children = Array.isArray(node.children) ? node.children as CmsDoc[] : [];
      return children.flatMap((child) => textChildren(child, [...inherited, key], markDefs));
    }
    const children = Array.isArray(node.children) ? node.children as CmsDoc[] : [];
    return children.flatMap((child) => textChildren(child, inherited, markDefs));
  };

  const addBlock = (node: CmsDoc, style = "normal", listItem?: "bullet" | "number", level = 1) => {
    const markDefs: CmsDoc[] = [];
    const children = (Array.isArray(node.children) ? node.children as CmsDoc[] : []).flatMap((child) => textChildren(child, [], markDefs));
    result.push({ _type: "block", _key: `block-${result.length}`, style, ...(listItem ? { listItem, level } : {}), markDefs, children });
  };

  const visit = (node: CmsDoc, depth = 1) => {
    if (node.type === "paragraph") addBlock(node);
    else if (node.type === "heading") addBlock(node, String(node.tag || "h2"));
    else if (node.type === "quote") addBlock(node, "blockquote");
    else if (node.type === "list") {
      const itemType = node.listType === "number" ? "number" : "bullet";
      const children = Array.isArray(node.children) ? node.children as CmsDoc[] : [];
      for (const child of children) {
        if (child.type === "listitem") addBlock(child, "normal", itemType, depth);
        else if (child.type === "list") visit(child, depth + 1);
      }
    } else if (node.type === "upload" || node.type === "image") {
      const media = relation(node.value) || node;
      const url = media.url || media.filename && `/media/${media.filename}`;
      if (url) result.push({ _type: "image", _key: `image-${result.length}`, asset: { url }, alt: String(node.altText || media.alt || ""), caption: String(node.caption || "") });
    } else if (node.type === "horizontalrule") {
      addBlock({ children: [{ type: "text", text: "—" }] });
    } else {
      const children = Array.isArray(node.children) ? node.children as CmsDoc[] : [];
      children.forEach((child) => visit(child, depth));
    }
  };
  nodes.forEach((node) => visit(node));
  return result;
}

function mapPost(doc: CmsDoc) {
  const cover = mapCover(doc.coverImage);
  const authorName = String(doc.author || "STMarketing");
  return {
    _id: String(doc.id || doc._id || ""),
    title: String(doc.title || ""),
    slug: toSlug(doc),
    excerpt: String(doc.excerpt || ""),
    publishedAt: dateValue(doc.publishedAt, doc.createdAt),
    updatedAt: doc.updatedAt ? dateValue(doc.updatedAt) : undefined,
    featured: Boolean(doc.featured),
    cover,
    author: { name: authorName, slug: "stmarketing" },
    categories: mapTaxonomy(doc.categories),
    tags: mapTaxonomy(doc.tags),
    body: lexicalToPortable(doc.body),
    seoTitle: doc.seoTitle || undefined,
    seoDescription: doc.seoDescription || undefined,
    canonicalUrl: doc.canonicalUrl || undefined,
    noIndex: Boolean(doc.noIndex),
  };
}

async function publishedQuery(extraWhere: CmsDoc = {}, start = 0, end = 12) {
  const payload = await cms();
  const limit = Math.max(1, end - start);
  const page = Math.floor(start / limit) + 1;
  return payload.find({
    collection: "posts",
    depth: 2,
    limit,
    page,
    sort: "-publishedAt",
    where: { and: [{ _status: { equals: "published" } }, { or: [{ publishedAt: { less_than_equal: new Date().toISOString() } }, { publishedAt: { equals: null } }] }, { noIndex: { not_equals: true } }, extraWhere] },
    overrideAccess: false,
  });
}

export async function fetchPublishedPosts(start = 0, end = 12) {
  if (!cmsConfigured) return [];
  const result = await publishedQuery({}, start, end);
  return result.docs.map((doc) => mapPost(doc as CmsDoc));
}

export async function fetchPostCount() {
  if (!cmsConfigured) return 0;
  const result = await publishedQuery({}, 0, 1);
  return result.totalDocs;
}

export async function fetchPostBySlug(slug: string) {
  if (!cmsConfigured) return null;
  const payload = await cms();
  const result = await payload.find({
    collection: "posts", depth: 2, limit: 1,
    where: { and: [{ slug: { equals: slug } }, { _status: { equals: "published" } }, { or: [{ publishedAt: { less_than_equal: new Date().toISOString() } }, { publishedAt: { equals: null } }] }] },
    overrideAccess: false,
  });
  return result.docs[0] ? mapPost(result.docs[0] as CmsDoc) : null;
}

export async function fetchTaxonomy(type: "category" | "tag", slug: string, start = 0, end = 12) {
  if (!cmsConfigured) return null;
  const payload = await cms();
  const collection = type === "category" ? "categories" : "tags";
  const taxResult = await payload.find({ collection, limit: 1, where: { slug: { equals: slug } }, overrideAccess: false });
  const tax = taxResult.docs[0] as CmsDoc | undefined;
  if (!tax) return null;
  const relationshipKey = type === "category" ? "categories" : "tags";
  const where = { [relationshipKey]: { contains: tax.id } };
  const result = await publishedQuery(where, start, end || start + 1);
  const posts = result.docs.map((doc) => mapPost(doc as CmsDoc));
  return {
    title: String(tax.title || ""), description: tax.description || undefined,
    seoTitle: tax.seoTitle || undefined, seoDescription: tax.seoDescription || undefined,
    slug: toSlug(tax), posts, count: result.totalDocs,
  };
}

export async function fetchSitemapEntries() {
  if (!cmsConfigured) return { posts: [], categories: [], tags: [] };
  const payload = await cms();
  const postsResult = await publishedQuery({}, 0, 1000);
  const categoriesResult = await payload.find({ collection: "categories", limit: 1000, overrideAccess: false });
  const tagsResult = await payload.find({ collection: "tags", limit: 1000, overrideAccess: false });
  const posts = postsResult.docs.map((raw) => {
    const post = mapPost(raw as CmsDoc);
    return { slug: post.slug, canonicalUrl: post.canonicalUrl, updatedAt: post.updatedAt || post.publishedAt, image: post.cover?.asset?.url };
  });
  const usedCategories = new Set(postsResult.docs.flatMap((doc) => relationArray((doc as CmsDoc).categories).map(toSlug)));
  const usedTags = new Set(postsResult.docs.flatMap((doc) => relationArray((doc as CmsDoc).tags).map(toSlug)));
  return {
    posts,
    categories: categoriesResult.docs.map((doc) => ({ slug: toSlug(doc as CmsDoc) })).filter((doc) => usedCategories.has(doc.slug)),
    tags: tagsResult.docs.map((doc) => ({ slug: toSlug(doc as CmsDoc) })).filter((doc) => usedTags.has(doc.slug)),
  };
}
