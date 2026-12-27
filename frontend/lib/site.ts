import type { Metadata } from "next";
import { profile } from "@/lib/data";

const configuredSiteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? profile.website);
// The apex permanently redirects to www; metadata must never advertise the redirecting host.
if (configuredSiteUrl.hostname === "youssefyouyou.com") configuredSiteUrl.hostname = "www.youssefyouyou.com";
export const siteUrl = configuredSiteUrl.toString().replace(/\/$/, "");
export const defaultOgImage = new URL("/opengraph-image", siteUrl).href;

export function legacyLanguages(path: string) {
  const translations: Record<string, Record<string, string>> = {
    "/blog": { en: "/blog", fr: "/fr/blog", ar: "/ar/blog", "x-default": "/blog" },
    "/services/web-developer-nador": { en: "/services/web-developer-nador", fr: "/fr/developpeur-web-nador", ar: "/ar/web-developer-nador", "x-default": "/services/web-developer-nador" },
    "/services/laravel-developer-morocco": { en: "/services/laravel-developer-morocco", fr: "/fr/developpeur-laravel-maroc", "x-default": "/services/laravel-developer-morocco" },
    "/services/react-nextjs-developer-morocco": { en: "/services/react-nextjs-developer-morocco", fr: "/fr/developpeur-react-nextjs-maroc", "x-default": "/services/react-nextjs-developer-morocco" },
  };
  return translations[path] ?? Object.values(translations).find(group => Object.values(group).includes(path));
}

export function brandedTitle(title: string) {
  const concise: Record<string, string> = {
    "Building Admin Dashboards with Laravel, React and Role Permissions": "Laravel & React Admin Dashboards",
    "From Excel Automation to Web Applications: A Practical Business Guide": "From Excel to Business Web Applications",
    "Common Cloudflare, Nginx and Laravel Deployment Errors and How to Fix Them": "Fix Cloudflare, Nginx & Laravel Deployment Errors",
    "How I Deploy Laravel and Next.js on Ubuntu with Nginx, PM2 and SSL": "Deploy Laravel & Next.js on Ubuntu",
    "How to Fix Vite Build Assets Not Loading in Production": "Fix Laravel Vite Assets in Production",
    "Laravel API + React Dashboard Architecture for Business Platforms": "Laravel API & React Dashboard Architecture",
    "How I Structure SaaS Projects with Laravel API and React Frontend": "Laravel & React SaaS Project Structure",
  };
  const subject = concise[title] ?? (title.length > 49 && title.includes(" | ") ? title.split(" | ")[0] : title);
  return subject.includes("Youssef Youyou") ? subject : `${subject} | Youssef Youyou`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteUrl}/`).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: brandedTitle(title) },
    description,
    alternates: { canonical: path, languages: legacyLanguages(path) },
    openGraph: {
      type: "website",
      title: brandedTitle(title),
      description,
      url: path,
      siteName: "Youssef Youyou",
      images: [{ url: image, width: 1200, height: 630, alt: `${title} – Youssef Youyou` }],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle(title),
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
