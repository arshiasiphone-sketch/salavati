import type { Metadata, Viewport } from "next";
import "@fontsource-variable/estedad";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { profile } from "@/content/profile";
import { getSiteOrigin } from "@/lib/site";

const origin = getSiteOrigin() || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Strategic Noir — Brand Strategy & Marketing", template: "%s | Strategic Noir" },
  description: "A bilingual portfolio spanning brand strategy, marketing, content architecture, campaigns, and marketing operations.",
  alternates: getSiteOrigin() ? { canonical: "/", languages: { "fa-IR": "/?lang=fa", en: "/?lang=en" } } : undefined,
  openGraph: { type: "website", title: "Strategic Noir — Brand Strategy", description: "Brand strategy, narrative, and execution.", siteName: "Strategic Noir", locale: "fa_IR" },
  twitter: { card: "summary_large_image", title: "Strategic Noir — Brand Strategy", description: "Brand strategy, narrative, and execution." },
  robots: { index: Boolean(getSiteOrigin()), follow: Boolean(getSiteOrigin()) },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090A0C" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const personData = getSiteOrigin() && !profile.name.startsWith("[") ? {
    "@context": "https://schema.org", "@type": "Person", name: profile.name,
    url: getSiteOrigin(),
    sameAs: [profile.linkedin, profile.instagram, profile.website].filter(Boolean),
  } : null;
  return <html lang="fa-IR" dir="rtl"><body>{personData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personData).replace(/</g, "\\u003c") }} />}{children}</body></html>;
}
