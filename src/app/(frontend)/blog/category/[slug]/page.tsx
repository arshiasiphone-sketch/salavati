export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { cmsConfigured, fetchTaxonomy } from "@/lib/cms";

const PAGE_SIZE = 9;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await fetchTaxonomy("category", slug, 0, 0);
  return {
    title: category?.seoTitle || category?.title || "دسته‌بندی مقاله‌ها",
    description: category?.seoDescription || category?.description,
    alternates: { canonical: `/blog/category/${slug}` },
    robots: cmsConfigured && (category?.count || 0) > 0 ? { index: true, follow: true } : { index: false, follow: true },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await fetchTaxonomy("category", slug, 0, PAGE_SIZE);
  if (!category) notFound();
  const posts = category.posts || [];

  return <BlogShell label="STMARKETING / دسته‌بندی"><section className="blog-listing blog-archive">
    <div className="blog-section-head"><div><span className="blog-section-index">CATEGORY / {category.slug.toUpperCase()}</span><h1>{category.title}</h1><p className="blog-taxonomy-description">{category.description}</p></div></div>
    {posts.length ? <div className="blog-post-grid">{posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div> : <p className="blog-taxonomy-empty">در این دسته هنوز مقاله‌ای منتشر نشده است.</p>}
    <BlogPagination page={1} totalPages={Math.ceil(category.count / PAGE_SIZE)} base={`/blog/category/${slug}`} />
  </section></BlogShell>;
}
