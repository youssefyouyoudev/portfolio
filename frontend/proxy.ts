import { NextResponse, type NextRequest } from "next/server";

// Cloudflare terminates TLS before forwarding to the existing HTTP origin.
export function proxy(request: NextRequest) {
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim().toLowerCase();
  if (process.env.NODE_ENV === "production" && protocol === "http") {
    const target = request.nextUrl.clone();
    target.protocol = "https:";
    target.hostname = "www.youssefyouyou.com";
    target.port = "";
    return NextResponse.redirect(target, 308);
  }
  return NextResponse.next();
}
