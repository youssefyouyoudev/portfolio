import {Frame} from "@/components/consultancy/Frame";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getLocationPage, locationPageSlugs } from "@/lib/location-content";
import { brandedTitle, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return locationPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLocationPage(slug);
  return {
    title: { absolute: brandedTitle(page?.title ?? "Location") },
    description: page?.description,
    alternates: { canonical: page ? `/locations/${page.slug}` : "/locations" },
    openGraph: page ? { title: brandedTitle(page.title), description: page.description, url: `/locations/${page.slug}`, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${page.city} web developer service page` }] } : undefined,
    twitter: page ? { card: "summary_large_image", title: brandedTitle(page.title), description: page.description, images: ["/opengraph-image"] } : undefined,
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const page = getLocationPage(slug);
  if (!page) notFound();

  const url = `${siteUrl}/locations/${page.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      url,
      provider: { "@type": "Person", name: "Youssef Youyou", jobTitle: "Full-Stack Developer", url: siteUrl },
      areaServed: page.city,
      description: page.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
  ];

  return (
    <Frame locale="en"><div className="yy-container editorial">
      <JsonLd data={structuredData} />
      <div className="relative mx-auto max-w-7xl">


        <section className="mt-10 grid gap-8 rounded-[2rem] border p-6 md:p-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em]">Location</p>
            <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">{page.h1}</h1>
            <p className="mt-6 text-lg leading-8">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/work-with-me" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm transition hover:-translate-y-0.5 yy-button">
                Request Estimate <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition">
                View Case Studies
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border p-6 md:p-8">
            <MapPin className="" />
            <p className="mt-4 text-2xl">Based in Nador, available for {page.city} projects through remote collaboration.</p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border p-6 md:p-8">
            <BadgeCheck className="" />
            <h2 className="mt-4 text-2xl">Business types in {page.city}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {page.businessTypes.map((item) => <span key={item} className="rounded-full border px-3 py-1 text-xs font-bold">{item}</span>)}
            </div>
          </article>
          <article className="rounded-3xl border p-6 md:p-8">
            <BadgeCheck className="" />
            <h2 className="mt-4 text-2xl">Useful website and software use cases</h2>
            <div className="mt-5 grid gap-3">
              {page.useCases.map((item) => <p key={item} className="rounded-2xl border p-4 text-sm font-semibold">{item}</p>)}
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-[2rem] border p-6 text-center md:p-10">
          <h2 className="text-3xl">Need a website, dashboard or automation system for {page.city}?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7">Send your business goal, current problem, timeline and budget range. I will help translate it into a realistic technical scope.</p>
          <Link href="/contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition yy-button">Contact Me <ArrowRight size={16} /></Link>
        </section>
      </div>
    </div></Frame>
  );
}
