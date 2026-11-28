export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Link from "next/link";
import { BlogPagination, BlogShell } from "@/components/blog/BlogShell";
import PostCard from "@/components/blog/PostCard";
import { fetchPublishedPosts, fetchPostCount, cmsConfigured } from "@/lib/cms";

export const metadata: Metadata = {
  title: "مجله و مقالات",
  description: "یادداشت‌ها و مقالاتی درباره استراتژی برند، بازاریابی، معماری محتوا و رشد.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
        title: "مجله STMarketing",
        description: "مقالات و یادداشت‌های تخصصی درباره برند، بازاریابی، محتوا و رشد.",
  },
};

const PAGE_SIZE = 9;

export default async function BlogIndex() {
  const [posts, count] = await Promise.all([
    fetchPublishedPosts(0, PAGE_SIZE),
    fetchPostCount(),
  ]);

  return (
    <BlogShell label="STMARKETING / JOURNAL">
      <section className="blog-hero">
        <div className="blog-hero-copy">
          <span className="blog-hero-index">01 — JOURNAL</span>
          <h1>
            ایده‌ها،<br />
            <em>در عمق.</em>
          </h1>
          <p>
            نگاه‌هایی به استراتژی برند، بازاریابی، محتوا و سازوکار رشد؛ از فهم مسئله تا تصمیم و اجرا.
          </p>
        </div>
        <div className="blog-hero-art" aria-hidden="true">
          <span className="blog-orbit blog-orbit-outer" />
          <span className="blog-orbit blog-orbit-inner" />
          <span className="blog-orbit-dot" />
          <span className="blog-art-label">THINK / BUILD / GROW</span>
        </div>
      </section>

      <section className="blog-listing">
        <div className="blog-section-head">
          <div>
            <span className="blog-section-index">02 / LIBRARY</span>
            <h2>آخرین نوشته‌ها</h2>
          </div>
          <span className="blog-post-count">{count.toLocaleString("fa-IR")} مقاله</span>
        </div>

        {posts.length ? (
          <div className="blog-post-grid">
            {posts.map((post: { _id: string; slug: string }) => (
              <PostCard key={post._id} post={post as never} />
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <span className="blog-empty-mark">S.</span>
            <h3>{cmsConfigured ? "نوشته‌های تازه به‌زودی منتشر می‌شوند" : "مجله در حال آماده‌سازی است"}</h3>
            <p>
              {cmsConfigured
                ? "مقاله‌ای برای نمایش عمومی وجود ندارد. نوشته‌ها پس از تکمیل و انتشار از پنل مدیریت در همین صفحه نمایش داده می‌شوند."
                : "سامانه مدیریت محتوا هنوز آماده اتصال نیست. برای بررسی تنظیمات به پنل مدیریت مراجعه کنید."}
            </p>
            {cmsConfigured && <Link href="/admin/collections/posts">مدیریت مقاله‌ها <span aria-hidden="true">←</span></Link>}
          </div>
        )}

        <BlogPagination page={1} totalPages={Math.ceil(count / PAGE_SIZE)} />
      </section>
    </BlogShell>
  );
}
