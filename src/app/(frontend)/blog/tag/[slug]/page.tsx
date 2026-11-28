export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { cmsConfigured, fetchTaxonomy } from "@/lib/cms";

const PAGE_SIZE = 9;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tag = await fetchTaxonomy("tag", slug, 0, 0);
  return {
    title: tag?.title ? `برچسب: ${tag.title}` : "برچسب مقاله",
    description: tag?.seoDescription || tag?.description,
    alternates: { canonical: `/blog/tag/${slug}` },
    robots: cmsConfigured && (tag?.count || 0) > 0 ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function TagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tag = await fetchTaxonomy("tag", slug, 0, PAGE_SIZE);
  if (!tag) notFound();
  const posts = tag.posts || [];

  return <BlogShell label="STMARKETING / برچسب"><section className="blog-listing blog-archive">
    <div className="blog-section-head"><div><span className="blog-section-index">TAG / {tag.slug.toUpperCase()}</span><h1>#{tag.title}</h1></div></div>
    {posts.length ? <div className="blog-post-grid">{posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div> : <p className="blog-taxonomy-empty">برای این برچسب هنوز مقاله‌ای منتشر نشده است.</p>}
    <BlogPagination page={1} totalPages={Math.ceil(tag.count / PAGE_SIZE)} base={`/blog/tag/${slug}`} />
  </section></BlogShell>;
}
