import { notFound } from "next/navigation";
import articles from "@/content/buyer-guides.json";
import { localePath, type Locale } from "./consultancy";

export const guideDate = "2026-12-28";
export const guidePath = (locale: Locale, slug: string) =>
  localePath(locale, `/guides/${slug}`);

export function guideParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export function buyerGuide(locale: Locale, slug: string) {
  const guide = articles.find(article => article.slug === slug);
  if (!guide) notFound();
  return { ...guide, text: guide.copy[locale] };
}
