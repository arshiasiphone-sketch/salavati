import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const origin = getSiteOrigin();
  const configured = Boolean(origin) && process.env.VERCEL_ENV !== "preview";
  return {
    rules: {
      userAgent: "*",
      ...(configured ? { allow: "/", disallow: ["/admin", "/api", "/graphql", "/studio"] } : { disallow: "/" }),
    },
    ...(configured ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
