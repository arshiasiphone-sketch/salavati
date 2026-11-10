import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { fetchTaxonomy } from "@/lib/sanity";

const PAGE_SIZE = 9;

export async function generateMetadata({ params }: { params: Promise<{ slug: string; page: string }> }): Promise<Metadata> {
  const { slug, page: raw } = await params;
  const tag = await fetchTaxonomy("tag", slug, 0, 0);
  return { title: tag?.title ? `برچسب: ${tag.title} — صفحه ${raw}` : "برچسب", alternates: { canonical: `/blog/tag/${slug}/page/${raw}` }, robots: { index: false, follow: true } };
}

export default async function TagArchivePage({ params }: { params: Promise<{ slug: string; page: string }> }) {
  const { slug, page: raw } = await params;
  const page = Number(raw);
  if (!Number.isInteger(page) || page < 2) notFound();
  const tag = await fetchTaxonomy("tag", slug, (page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  if (!tag || page > Math.ceil(tag.count / PAGE_SIZE)) notFound();
  return <BlogShell label="مجله / آرشیو برچسب"><section className="blog-listing blog-archive"><div className="blog-section-head"><div><span className="blog-section-index">TAG / {tag.slug.toUpperCase()} / {String(page).padStart(2, "0")}</span><h1>#{tag.title}</h1></div></div><div className="blog-post-grid">{tag.posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div><BlogPagination page={page} totalPages={Math.ceil(tag.count / PAGE_SIZE)} base={`/blog/tag/${slug}`} /></section></BlogShell>;
}
