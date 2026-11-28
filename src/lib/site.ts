export function getSiteOrigin(): string | null {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const raw = configured || (vercelProductionHost ? `https://${vercelProductionHost}` : undefined);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (!(["https:", "http:"].includes(url.protocol))) return null;
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(url.hostname)) return null;
    if (["example.com", "www.example.com"].includes(url.hostname) || url.hostname.endsWith(".example")) return null;
    return url.origin;
  } catch {
    return null;
  }
}

export function resolveCanonical(candidate: string | undefined, fallbackPath: string): string {
  const origin = getSiteOrigin() || "http://localhost:3000";
  if (candidate) {
    try {
      const url = new URL(candidate);
      if (url.origin === origin && ["https:", "http:"].includes(url.protocol)) return url.href;
    } catch {
      // Invalid editorial overrides fall back to the route's canonical.
    }
  }
  return fallbackPath.startsWith("/") ? fallbackPath : `/${fallbackPath}`;
}
