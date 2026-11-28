import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { profile } from "@/content/profile";
import { getSiteOrigin } from "@/lib/site";

const origin = getSiteOrigin() || "https://stmarketing.vercel.app";
const shouldIndex = Boolean(getSiteOrigin()) && process.env.VERCEL_ENV !== "preview";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "STMarketing | Personal Brand & Marketing", template: "%s | STMarketing" },
  description: "STMarketing — personal brand, strategic marketing, creative work, and professional articles.",
  alternates: getSiteOrigin() ? { canonical: "/", languages: { "fa-IR": "/?lang=fa", en: "/?lang=en" } } : undefined,
  openGraph: { type: "website", title: "STMarketing", description: "Personal brand, strategic marketing, and professional articles.", siteName: "STMarketing", locale: "fa_IR" },
  twitter: { card: "summary_large_image", title: "STMarketing", description: "Personal brand, strategic marketing, and professional articles." },
  robots: { index: shouldIndex, follow: shouldIndex },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090A0C" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const brandData = getSiteOrigin() ? {
    "@context": "https://schema.org", "@type": "Organization", name: "STMarketing",
    url: getSiteOrigin(), logo: `${getSiteOrigin()}/icon.svg`,
  } : null;
  const personData = getSiteOrigin() && !profile.name.startsWith("[") && profile.name !== "STMarketing" ? {
    "@context": "https://schema.org", "@type": "Person", name: profile.name,
    url: getSiteOrigin(),
    sameAs: [profile.linkedin, profile.instagram, profile.website].filter(Boolean),
  } : null;
  return <html lang="fa-IR" dir="rtl"><body>{brandData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([brandData, personData].filter(Boolean)).replace(/</g, "\\u003c") }} />}{children}</body></html>;
}
