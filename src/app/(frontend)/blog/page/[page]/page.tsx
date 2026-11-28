export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { fetchPostCount, fetchPublishedPosts } from "@/lib/cms";

const PAGE_SIZE = 9;

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  return { title: `آرشیو مقاله‌ها — صفحه ${page}`, alternates: { canonical: `/blog/page/${page}` }, robots: { index: false, follow: true } };
}

export default async function BlogPage({ params }: { params: Promise<{ page: string }> }) {
  const { page: raw } = await params;
  const page = Number(raw);
  if (!Number.isInteger(page) || page < 2) notFound();
  const count = await fetchPostCount();
  const pages = Math.ceil(count / PAGE_SIZE);
  if (page > pages) notFound();
  const posts = await fetchPublishedPosts((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return <BlogShell label="STMARKETING / آرشیو"><section className="blog-listing blog-archive">
    <div className="blog-section-head"><div><span className="blog-section-index">ARCHIVE / {String(page).padStart(2, "0")}</span><h1>آرشیو مقاله‌ها</h1></div></div>
    {posts.length ? <div className="blog-post-grid">{posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div> : <p className="blog-taxonomy-empty">مقاله‌ای در این صفحه وجود ندارد.</p>}
    <BlogPagination page={page} totalPages={pages}/>
  </section></BlogShell>;
}
