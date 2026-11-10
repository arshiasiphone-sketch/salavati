import Link from "next/link";

export function BlogShell({ children, label = "مجله استراتژیک" }: { children: React.ReactNode; label?: string }) {
  return <main className="blog-shell" dir="rtl"><header className="blog-topbar"><Link href="/" className="blog-brand"><span className="blog-brand-symbol">S<span>.</span></span><span>استراتژی / اجرا</span></Link><nav aria-label="ناوبری بلاگ"><Link href="/">صفحه اصلی</Link><Link href="/blog">مجله</Link></nav></header><div className="blog-content"><p className="blog-eyebrow"><span className="blog-eyebrow-mark"/> {label}</p>{children}</div><footer className="blog-footer"><Link href="/">Strategic Noir</Link><span>روایت استراتژی. اجرای جزئیات.</span></footer></main>;
}

export function BlogPagination({ page, totalPages, base = "/blog" }: { page: number; totalPages: number; base?: string }) {
  if (totalPages <= 1) return null;
  return <nav className="blog-pagination" aria-label="صفحه‌بندی">{page > 1 && <Link href={page === 2 ? base : `${base}/page/${page - 1}`}>← قبلی</Link>}<span>صفحه {page} از {totalPages}</span>{page < totalPages && <Link href={`${base}/page/${page + 1}`}>بعدی →</Link>}</nav>;
}
