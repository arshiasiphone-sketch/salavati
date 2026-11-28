import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (process.env.VERCEL === "1" && !process.env.DATABASE_URL?.startsWith("postgres")) {
    return NextResponse.redirect(new URL("/blog?cms=database-required", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };
