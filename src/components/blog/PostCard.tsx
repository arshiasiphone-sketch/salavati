import Image from "next/image";
import Link from "next/link";

type PostCardData = { _id: string; title: string; slug: string; excerpt: string; publishedAt: string; cover?: { asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } }; alt?: string } | null; author?: { name?: string } | null; categories?: { title: string; slug: string }[] | null };

export default function PostCard({ post }: { post: PostCardData }) {
  const imageUrl = post.cover?.asset?.url;
  return <article className="blog-post-card"><Link href={`/blog/${post.slug}`} className="blog-card-image" aria-label={post.title}>{imageUrl ? <Image src={imageUrl} alt={post.cover?.alt || post.title} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" /> : <span className="blog-card-image-placeholder">S.</span>}<span className="blog-card-image-index">EDITORIAL / {post._id.slice(-4).toUpperCase()}</span></Link><div className="blog-card-body"><div className="blog-card-meta"><time dateTime={post.publishedAt}>{new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(post.publishedAt))}</time>{post.categories?.[0] && <Link href={`/blog/category/${post.categories[0].slug}`}>{post.categories[0].title}</Link>}</div><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.excerpt}</p><div className="blog-card-bottom"><span>{post.author?.name || "تیم تحریریه"}</span><Link href={`/blog/${post.slug}`} aria-label={`مطالعه ${post.title}`}>مطالعه مقاله <span aria-hidden>↗</span></Link></div></div></article>;
}
