import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { hasPostgresDatabase } from "@/lib/database";

export function proxy(request: NextRequest) {
  if (process.env.VERCEL === "1" && !hasPostgresDatabase) {
    return NextResponse.redirect(new URL("/blog?cms=database-required", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
