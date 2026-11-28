import config from "@payload-config";
import type { Metadata } from "next";
import { RootLayout } from "@payloadcms/next/layouts";
import "@payloadcms/next/css";
import { payloadServerFunction } from "./actions";
import { importMap } from "./admin/importMap.js";
import "./admin/payload-admin.css";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function PayloadLayout({ children }: { children: React.ReactNode }) {
  return <RootLayout config={config} importMap={importMap} serverFunction={payloadServerFunction} htmlProps={{ lang: "fa", dir: "rtl" }}>{children}</RootLayout>;
}


