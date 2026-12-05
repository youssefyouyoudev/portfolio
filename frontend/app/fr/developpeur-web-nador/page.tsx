import type { Metadata } from "next";
import { AuthorityPage } from "@/components/seo/AuthorityPage";
import { authorityPages } from "@/lib/authority-content";

const page = authorityPages["fr/developpeur-web-nador"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `/${page.slug}`, languages: { ar: "/ar/web-developer-nador", en: "/services/web-developer-nador", fr: `/${page.slug}` } },
  openGraph: { title: page.title, description: page.description, url: `/${page.slug}`, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Développeur Full-Stack Laravel React à Nador Maroc" }] },
  twitter: { card: "summary_large_image", title: page.title, description: page.description },
};

export default function DeveloppeurWebNadorPage() {
  return <AuthorityPage page={page} />;
}
