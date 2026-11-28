export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogShell } from "@/components/blog/BlogShell";
import PortableContent from "@/components/blog/PortableContent";
import { cmsConfigured, fetchPostBySlug } from "@/lib/cms";
import { getSiteOrigin, resolveCanonical } from "@/lib/site";

type Article = {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  body: unknown[];
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  cover?: { asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } }; alt?: string } | null;
  author?: { name?: string; slug?: string } | null;
  categories?: { title: string; slug: string }[] | null;
  tags?: { title: string; slug: string }[] | null;
};

const getArticle = async (slug: string) => fetchPostBySlug(slug) as Promise<Article | null>;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getArticle(slug);
  if (!post) return { title: "مقاله پیدا نشد", robots: { index: false, follow: false } };

  const origin = getSiteOrigin() || "http://localhost:3000";
  const canonical = new URL(resolveCanonical(post.canonicalUrl, `/blog/${post.slug}`), origin).href;
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.cover?.asset?.url;

  return {
    title,
    description,
    alternates: { canonical },
    robots: post.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: post.author?.name ? [post.author.name] : undefined,
      images: image ? [{ url: image, alt: post.cover?.alt || post.title }] : undefined,
      locale: "fa_IR",
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getArticle(slug);
  if (!post) notFound();

  const origin = getSiteOrigin() || "http://localhost:3000";
  const canonical = new URL(resolveCanonical(post.canonicalUrl, `/blog/${post.slug}`), origin).href;
  const publisher = {
    "@type": "Organization",
    name: "STMarketing",
    url: origin,
    logo: { "@type": "ImageObject", url: `${origin}/icon.svg` },
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: post.author?.name ? { "@type": "Person", name: post.author.name } : publisher,
    publisher,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    url: canonical,
    image: post.cover?.asset?.url ? [post.cover.asset.url] : undefined,
    articleSection: post.categories?.map((category) => category.title),
    keywords: post.tags?.map((tag) => tag.title).join(", "),
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: origin },
      { "@type": "ListItem", position: 2, name: "مجله", item: `${origin}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: canonical },
    ],
  };

  return (
    <BlogShell label="STMARKETING / مقاله">
      <article className="blog-article">
        <nav className="blog-breadcrumb" aria-label="مسیر صفحه">
          <Link href="/">خانه</Link><span> / </span><Link href="/blog">مجله</Link><span> / </span><span>{post.title}</span>
        </nav>
        <header className="blog-article-header">
          <div className="blog-article-meta">
            <time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(post.publishedAt))}</time>
            {post.categories?.map((category) => <Link key={category.slug} href={`/blog/category/${category.slug}`}>{category.title}</Link>)}
          </div>
          <h1>{post.title}</h1>
          <p className="blog-article-excerpt">{post.excerpt}</p>
          <div className="blog-article-author">
            <span className="blog-author-mark">ST.</span>
            <div><strong>{post.author?.name || "STMarketing"}</strong><small>نویسنده</small></div>
            <span className="blog-reading-label">STMARKETING / JOURNAL</span>
          </div>
        </header>
        {post.cover?.asset?.url && (
          <figure className="blog-article-cover">
            <Image src={post.cover.asset.url} alt={post.cover.alt || post.title} width={post.cover.asset.metadata?.dimensions?.width || 1600} height={post.cover.asset.metadata?.dimensions?.height || 900} priority sizes="(max-width: 760px) 100vw, 1100px" />
          </figure>
        )}
        <div className="blog-article-layout">
          <aside className="blog-article-aside"><span>IN THIS STORY</span><div className="blog-aside-line"/><Link href="/blog">← همه مقاله‌ها</Link>{post.tags?.map((tag) => <Link key={tag.slug} href={`/blog/tag/${tag.slug}`}>#{tag.title}</Link>)}</aside>
          <div className="blog-article-content"><PortableContent value={post.body as never}/></div>
        </div>
        <footer className="blog-article-end"><span>STMARKETING / END</span><Link href="/blog">بازگشت به مجله <span>↗</span></Link></footer>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbs]).replace(/</g, "\\u003c") }} />
      {!cmsConfigured && <p className="blog-config-note">سامانه مدیریت محتوا هنوز پیکربندی نشده است.</p>}
    </BlogShell>
  );
}
