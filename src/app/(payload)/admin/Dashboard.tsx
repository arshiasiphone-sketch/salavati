import Link from "next/link";
import type { AdminViewServerProps } from "payload";

const PersianNumber = ({ value }: { value: number }) =>
  new Intl.NumberFormat("fa-IR").format(value);

const Glyph = ({ name }: { name: "article" | "category" | "tag" | "media" | "plus" | "arrow" | "clock" }) => {
  const paths: Record<typeof name, string> = {
    article: "M7 3h7l5 5v13H7z M14 3v5h5 M10 12h6 M10 16h6",
    category: "M3 5h8v6H3z M13 5h8v6h-8z M3 13h8v6H3z M13 13h8v6h-8z",
    tag: "M3 12V4h8l10 10-7 7L3 12z M7 8h.01",
    media: "M3 5h18v14H3z M3 15l5-5 4 4 3-3 6 6 M8 8h.01",
    plus: "M12 5v14 M5 12h14",
    arrow: "M5 12h14 M13 6l6 6-6 6",
    clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2",
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
};

const collectionCards = [
  { slug: "posts", label: "مقاله‌ها", icon: "article" as const, hint: "محتوا و انتشار" },
  { slug: "categories", label: "دسته‌بندی‌ها", icon: "category" as const, hint: "ساختار موضوعی" },
  { slug: "tags", label: "برچسب‌ها", icon: "tag" as const, hint: "دسته‌بندی جزئی" },
  { slug: "media", label: "کتابخانه رسانه", icon: "media" as const, hint: "تصویرهای سایت" },
];

export default async function Dashboard({ initPageResult }: AdminViewServerProps) {
  const payload = initPageResult.req.payload;
  const [posts, categories, tags, media, recent] = await Promise.all([
    payload.count({ collection: "posts" }),
    payload.count({ collection: "categories" }),
    payload.count({ collection: "tags" }),
    payload.count({ collection: "media" }),
    payload.find({ collection: "posts", limit: 5, sort: "-updatedAt", depth: 0, overrideAccess: true }),
  ]);

  const counts: Record<string, number> = {
    posts: posts.totalDocs,
    categories: categories.totalDocs,
    tags: tags.totalDocs,
    media: media.totalDocs,
  };

  return (
    <main className="sn-dashboard" dir="rtl">
      <header className="sn-dashboard__hero">
        <div className="sn-dashboard__hero-copy">
          <span className="sn-eyebrow"><span className="sn-eyebrow__dot" /> فضای کاری سالواتی</span>
          <h1>داشبورد <span>مدیریت محتوا</span></h1>
          <p>نمای کلی محتوای سایت، همراه با دسترسی سریع به کارهای روزمره.</p>
        </div>
        <Link className="sn-button sn-button--primary" href="/admin/collections/posts/create">
          <Glyph name="plus" /> مقاله جدید
        </Link>
      </header>

      <section className="sn-dashboard__section" aria-labelledby="sn-stats-title">
        <div className="sn-section-heading">
          <div><span className="sn-eyebrow">نمای کلی</span><h2 id="sn-stats-title">محتوای شما در یک نگاه</h2></div>
          <span className="sn-section-heading__note">آمار فعلی مجموعه‌ها</span>
        </div>
        <div className="sn-stat-grid">
          {collectionCards.map((item, index) => (
            <Link className={`sn-stat-card sn-stat-card--${index + 1}`} href={`/admin/collections/${item.slug}`} key={item.slug}>
              <div className="sn-stat-card__top"><span className="sn-stat-card__icon"><Glyph name={item.icon} /></span><span className="sn-stat-card__hint">{item.hint}</span></div>
              <div className="sn-stat-card__number"><PersianNumber value={counts[item.slug]} /></div>
              <div className="sn-stat-card__bottom"><span>{item.label}</span><span className="sn-stat-card__arrow"><Glyph name="arrow" /></span></div>
            </Link>
          ))}
        </div>
      </section>

      <div className="sn-dashboard__lower">
        <section className="sn-panel sn-panel--recent" aria-labelledby="sn-recent-title">
          <div className="sn-panel__heading"><div><span className="sn-eyebrow">آخرین فعالیت</span><h2 id="sn-recent-title">مقاله‌های اخیر</h2></div><Link className="sn-text-link" href="/admin/collections/posts">مشاهده همه <Glyph name="arrow" /></Link></div>
          {recent.docs.length ? (
            <div className="sn-recent-list">
              {recent.docs.map((post) => (
                <Link className="sn-recent-row" href={`/admin/collections/posts/${post.id}`} key={post.id}>
                  <span className="sn-recent-row__mark"><Glyph name="article" /></span>
                  <span className="sn-recent-row__main"><span className="sn-recent-row__title">{post.title || "مقاله بدون عنوان"}</span><span className="sn-recent-row__date"><Glyph name="clock" /> {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(post.updatedAt))}</span></span>
                  <span className={`sn-status ${post._status === "published" ? "sn-status--published" : "sn-status--draft"}`}>{post._status === "published" ? "منتشرشده" : "پیش‌نویس"}</span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="sn-empty-state"><span className="sn-empty-state__icon"><Glyph name="article" /></span><h3>هنوز مقاله‌ای ایجاد نشده</h3><p>اولین مقاله را بسازید تا محتوای سایت اینجا نمایش داده شود.</p><Link className="sn-button sn-button--primary" href="/admin/collections/posts/create"><Glyph name="plus" /> ساخت اولین مقاله</Link></div>
          )}
        </section>

        <aside className="sn-panel sn-panel--quick" aria-labelledby="sn-quick-title">
          <div className="sn-panel__heading"><div><span className="sn-eyebrow">شروع سریع</span><h2 id="sn-quick-title">چه کاری انجام می‌دهید؟</h2></div></div>
          <div className="sn-quick-links">
            <Link href="/admin/collections/posts/create" className="sn-quick-link"><span className="sn-quick-link__icon"><Glyph name="plus" /></span><span><strong>نوشتن مقاله</strong><small>ایجاد محتوای تازه برای بلاگ</small></span><Glyph name="arrow" /></Link>
            <Link href="/admin/collections/media" className="sn-quick-link"><span className="sn-quick-link__icon"><Glyph name="media" /></span><span><strong>افزودن تصویر</strong><small>مدیریت و بارگذاری رسانه‌ها</small></span><Glyph name="arrow" /></Link>
            <Link href="/admin/collections/categories/create" className="sn-quick-link"><span className="sn-quick-link__icon"><Glyph name="category" /></span><span><strong>ساخت دسته‌بندی</strong><small>سامان‌دهی موضوع‌های بلاگ</small></span><Glyph name="arrow" /></Link>
          </div>
          <div className="sn-quick-note"><span className="sn-quick-note__ornament">✳</span><div><strong>انتشار باکیفیت</strong><p>عنوان، تصویر شاخص و تنظیمات SEO مقاله را پیش از انتشار مرور کنید.</p></div></div>
        </aside>
      </div>
    </main>
  );
}
