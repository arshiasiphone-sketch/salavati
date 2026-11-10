import { NextStudio } from "next-sanity/studio";
import type { Metadata, Viewport } from "next";
import { metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio";
import Link from "next/link";
import { sanityConfigured } from "@/lib/sanity";
import config from "../../../../sanity.config";

export const dynamic = "force-static";
export const metadata: Metadata = { ...studioMetadata, title: { absolute: "مدیریت محتوا | Strategic Noir" } };
export const viewport: Viewport = { ...studioViewport };

export default function StudioPage() {
  if (!sanityConfigured) return <main className="studio-setup-needed" dir="rtl"><div className="studio-setup-card"><span className="studio-setup-symbol">S<span>.</span></span><p className="studio-setup-eyebrow">CONTENT MANAGEMENT / SETUP</p><h1>پنل محتوا هنوز متصل نشده</h1><p>ساختار Sanity Studio در پروژه آماده است؛ برای فعال‌شدن ورود مدیر و مدیریت مقاله‌ها، شناسه پروژه Sanity و Dataset را در متغیرهای محیطی تنظیم کنید.</p><code>NEXT_PUBLIC_SANITY_PROJECT_ID</code><code>NEXT_PUBLIC_SANITY_DATASET</code><p className="studio-setup-note">راهنمای اتصال و تنظیمات webhook در README پروژه درج شده است. بعد از تنظیم environment، سرور را دوباره اجرا کنید.</p><Link href="/blog">بازگشت به مجله ↗</Link></div></main>;
  return <NextStudio config={config} />;
}
