import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Deliver complete HTML/head to every client, including visitors without JavaScript.
  htmlLimitedBots: /.*/,
  poweredByHeader: false,
  experimental: { cpus: 2, globalNotFound: true },
  turbopack: { root: process.cwd() },
  async headers() {
    // Advertise the existing mobile LCP preload while the HTML is in flight.
    const mobileHero = {
      key: "Link",
      value: '</brand/dark768.webp>; rel=preload; as=image; media="(max-width:760px)"; fetchpriority=high',
    };
    return [
      ...["/", "/fr", "/ar"].map(source => ({ source, headers: [mobileHero] })),
      { source: "/:path*", headers: [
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
