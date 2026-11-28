import config from "@payload-config";
import type { Metadata } from "next";
import { RootPage, generatePageMetadata } from "@payloadcms/next/views";
import { importMap } from "../importMap.js";
import { redirect } from "next/navigation";

type Args = { params: Promise<{ segments: string[] }>; searchParams: Promise<{ [key: string]: string | string[] }> };

export const generateMetadata = async ({ params, searchParams }: Args): Promise<Metadata> => {
  if (process.env.VERCEL === "1" && !process.env.DATABASE_URL?.startsWith("postgres")) {
    return { title: "CMS database is not configured", robots: { index: false, follow: false } };
  }
  return generatePageMetadata({ config, params, searchParams });
};

export default function AdminPage({ params, searchParams }: Args) {
  if (process.env.VERCEL === "1" && !process.env.DATABASE_URL?.startsWith("postgres")) redirect("/blog?cms=database-required");
  return <RootPage config={config} importMap={importMap} params={params} searchParams={searchParams} />;
}
