export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { fetchTaxonomy } from "@/lib/cms";

const PAGE_SIZE = 9;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; page: string }> }): Promise<Metadata> {
  const { slug, page } = await params;
  const category = await fetchTaxonomy("category", slug, 0, 0);
  return { title: category?.title ? `${category.seoTitle || category.title} — صفحه ${page}` : "دسته‌بندی مقاله‌ها", alternates: { canonical: `/blog/category/${slug}/page/${page}` }, robots: { index: false, follow: true } };
}

export default async function CategoryArchivePage({ params }: { params: Promise<{ slug: string; page: string }> }) {
  const { slug, page: raw } = await params;
  const page = Number(raw);
  if (!Number.isInteger(page) || page < 2) notFound();
  const category = await fetchTaxonomy("category", slug, (page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  if (!category || page > Math.ceil(category.count / PAGE_SIZE)) notFound();

  return <BlogShell label="STMARKETING / آرشیو دسته‌بندی"><section className="blog-listing blog-archive">
    <div className="blog-section-head"><div><span className="blog-section-index">CATEGORY / {category.slug.toUpperCase()} / {String(page).padStart(2, "0")}</span><h1>{category.title}</h1><p className="blog-taxonomy-description">{category.description}</p></div></div>
    {category.posts.length ? <div className="blog-post-grid">{category.posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div> : <p className="blog-taxonomy-empty">مقاله‌ای در این صفحه وجود ندارد.</p>}
    <BlogPagination page={page} totalPages={Math.ceil(category.count / PAGE_SIZE)} base={`/blog/category/${slug}`} />
  </section></BlogShell>;
}
