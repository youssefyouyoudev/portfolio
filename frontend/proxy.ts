import { NextResponse, type NextRequest } from "next/server";

// Cloudflare terminates TLS before forwarding to the existing HTTP origin.
export function proxy(request: NextRequest) {
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0].trim().toLowerCase();
  // Keep loopback previews and Next's local image reads local. Public ingress still redirects.
  const host = (request.headers.get("host") ?? request.nextUrl.host).toLowerCase().replace(/:\d+$/, "");
  const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(host);
  // HTTPS apex requests must also use the same canonical host as metadata.
  // Never trust a supplied host as the redirect destination.
  const needsCanonicalHost = host === "youssefyouyou.com";
  if (process.env.NODE_ENV === "production" && !loopback && (protocol === "http" || needsCanonicalHost)) {
    const target = request.nextUrl.clone();
    target.protocol = "https:";
    target.hostname = "www.youssefyouyou.com";
    target.port = "";
    return NextResponse.redirect(target, 308);
  }
  return NextResponse.next();
}
