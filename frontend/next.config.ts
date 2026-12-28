import type { NextConfig } from "next";

// Only stable, byte-for-byte bootstrap snippets (theme and animation timing).
// Next streams per-route RSC data. Never share a nonce across cached responses.
const analytics = "https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com";
const api = "https://api.youssefyouyou.com";
const observation = [
  "default-src 'self'", "object-src 'none'", "base-uri 'self'", "frame-ancestors 'self'",
  "form-action 'self'", "frame-src 'self'", "worker-src 'self' blob:",
  "script-src 'self' 'sha256-zjP2BXYgSCCnXNMXI2IL1yRydoQdsGR/uCCr6kyKsD0=' 'sha256-7mu4H06fwDCjmnxxr/xNHyuQC6pLTHr4M2E4jXw5WZs=' https://www.googletagmanager.com",
  "script-src-attr 'none'", "style-src 'self' 'unsafe-inline'", "font-src 'self'",
  `img-src 'self' data: blob: ${api} ${analytics}`, `connect-src 'self' ${api} ${analytics}`,
  "report-to csp",
].join("; ");

const nextConfig: NextConfig = {
  // Deliver complete HTML/head to every client, including visitors without JavaScript.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  experimental: { cpus: 2, globalNotFound: true },
  turbopack: { root: process.cwd() },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "Content-Security-Policy-Report-Only", value: observation },
      { key: "Reporting-Endpoints", value: 'csp="/api/csp-report"' },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
    ] }];
  },
  images: {
    qualities: [75, 92],
    remotePatterns: [
      { protocol: "https", hostname: "api.youssefyouyou.com" },
      { protocol: "https", hostname: "youssefyouyou.com" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
};

export default nextConfig;
