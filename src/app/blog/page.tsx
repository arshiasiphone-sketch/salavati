import type { Metadata } from "next";
import Link from "next/link";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { fetchPublishedPosts, fetchPostCount, sanityConfigured } from "@/lib/sanity";

export const metadata: Metadata = { title: "مجله و مقالات", description: "یادداشت‌ها و مقالاتی درباره استراتژی برند، بازاریابی، معماری محتوا و رشد.", alternates: { canonical: "/blog" }, openGraph: { type: "website", title: "مجله استراتژیک", description: "یادداشت‌ها و مقالات استراتژی، برند و بازاریابی." } };
const PAGE_SIZE = 9;

export default async function BlogIndex() {
  const [posts, count] = await Promise.all([fetchPublishedPosts(0, PAGE_SIZE), fetchPostCount()]);
  return <BlogShell label="STRATEGIC NOIR / JOURNAL"><section className="blog-hero"><div className="blog-hero-copy"><span className="blog-hero-index">01 — JOURNAL</span><h1>ایده‌ها،<br/><em>در عمق.</em></h1><p>نگاه‌هایی به استراتژی برند، بازاریابی، محتوا و سازوکار رشد؛ از فهم مسئله تا تصمیم و اجرا.</p></div><div className="blog-hero-art" aria-hidden="true"><span className="blog-orbit blog-orbit-outer"/><span className="blog-orbit blog-orbit-inner"/><span className="blog-orbit-dot"/><span className="blog-art-label">THINK / BUILD / GROW</span></div></section><section className="blog-listing"><div className="blog-section-head"><div><span className="blog-section-index">02 / LIBRARY</span><h2>آخرین نوشته‌ها</h2></div><span className="blog-post-count">{count.toLocaleString("fa-IR")} مقاله</span></div>{posts.length ? <div className="blog-post-grid">{posts.map((post: { _id: string; slug: string }) => <PostCard key={post._id} post={post as never} />)}</div> : <div className="blog-empty"><span className="blog-empty-mark">S.</span><h3>{sanityConfigured ? "اولین نوشته‌ها در راه‌اند" : "زیرساخت مجله آماده اتصال است"}</h3><p>{sanityConfigured ? "هنوز مقاله‌ای منتشر نشده است. به‌زودی اینجا با نوشته‌های تازه به‌روز می‌شود." : "برای فعال‌شدن آرشیو، پروژه Sanity را با مقادیر environment معرفی‌شده در README متصل کنید."}</p>{!sanityConfigured && <Link href="/studio">ورود به پنل محتوا ↗</Link>}</div>}<BlogPagination page={1} totalPages={Math.ceil(count / PAGE_SIZE)} /></section></BlogShell>;
}
