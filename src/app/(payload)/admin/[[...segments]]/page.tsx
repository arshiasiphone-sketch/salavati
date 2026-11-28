import type { Metadata } from "next";
import { redirect } from "next/navigation";

type Args = { params: Promise<{ segments: string[] }>; searchParams: Promise<{ [key: string]: string | string[] }> };

export const generateMetadata = async ({ params, searchParams }: Args): Promise<Metadata> => {
  if (process.env.VERCEL === "1" && !process.env.DATABASE_URL?.startsWith("postgres")) {
    return { title: "CMS database is not configured", robots: { index: false, follow: false } };
  }
  const config = (await import("@payload-config")).default;
  const { generatePageMetadata } = await import("@payloadcms/next/views");
  return generatePageMetadata({ config, params, searchParams });
};

export default async function AdminPage({ params, searchParams }: Args) {
  if (process.env.VERCEL === "1" && !process.env.DATABASE_URL?.startsWith("postgres")) redirect("/blog?cms=database-required");
  const config = (await import("@payload-config")).default;
  const { RootPage } = await import("@payloadcms/next/views");
  const { importMap } = await import("../importMap.js");
  return <RootPage config={config} importMap={importMap} params={params} searchParams={searchParams} />;
}
