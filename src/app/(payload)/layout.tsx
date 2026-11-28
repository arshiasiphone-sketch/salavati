import type { Metadata } from "next";
import "@payloadcms/next/css";
import "./admin/payload-admin.css";
import { hasPostgresDatabase } from "@/lib/database";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function PayloadLayout({ children }: { children: React.ReactNode }) {
  if (process.env.VERCEL === "1" && !hasPostgresDatabase) {
    return <html lang="fa" dir="rtl"><body>{children}</body></html>;
  }
  const config = (await import("@payload-config")).default;
  const { RootLayout } = await import("@payloadcms/next/layouts");
  const { payloadServerFunction } = await import("./actions");
  const { importMap } = await import("./admin/importMap.js");
  return <RootLayout config={config} importMap={importMap} serverFunction={payloadServerFunction} htmlProps={{ lang: "fa", dir: "rtl" }}>{children}</RootLayout>;
}


