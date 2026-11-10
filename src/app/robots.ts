import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  const configured = Boolean(origin);
  return { rules: { userAgent: "*", ...(configured ? { allow: "/" } : { disallow: "/" }) }, ...(configured ? { sitemap: `${origin}/sitemap.xml` } : {}) };
}
