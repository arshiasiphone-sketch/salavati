import { revalidatePath, revalidateTag } from "next/cache";
import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || "";
  if (!secret || supplied.length !== secret.length || !timingSafeEqual(Buffer.from(supplied), Buffer.from(secret))) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return NextResponse.json({ message: "Content-Type must be application/json" }, { status: 415 });
  let body: unknown;
  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({ message: "Request body is required" }, { status: 400 });
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 32_768) { await reader.cancel(); return NextResponse.json({ message: "Payload too large" }, { status: 413 }); }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch { return NextResponse.json({ message: "Invalid JSON" }, { status: 400 }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ message: "JSON body must be an object" }, { status: 400 });
  const event = body as { _type?: unknown; slug?: { current?: unknown } };
  if (typeof event._type !== "string" || !["post", "category", "tag", "author"].includes(event._type)) return NextResponse.json({ message: "Unsupported document type" }, { status: 400 });
  revalidateTag("blog-posts", { expire: 0 });
  revalidateTag("blog-taxonomy", { expire: 0 });
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (event._type === "post" && typeof event.slug?.current === "string" && /^[\p{L}\p{N}-]{1,96}$/u.test(event.slug.current)) revalidatePath(`/blog/${event.slug.current}`);
  return NextResponse.json({ revalidated: true, type: event._type });
}
