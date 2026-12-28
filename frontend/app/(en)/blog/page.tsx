import {Frame} from "@/components/consultancy/Frame";
import { GuideList } from "@/components/consultancy/BuyerGuide";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { getBlogPosts } from "@/lib/api";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Technical Blog",
  description: "Practical technical articles by Youssef Youyou about Laravel, React, Next.js, dashboards, SaaS architecture, deployment, Vite fixes and SEO.",
  path: "/blog",
});

export default async function BlogPage() {
  const blogPosts = await getBlogPosts();

  return (
    <Frame locale="en"><div className="yy-container editorial">
      <div className="relative mx-auto max-w-7xl">


        <section className="mt-10 max-w-4xl">
          <p className="text-xs uppercase tracking-[0.3em]">Insights</p>
          <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">Software buying guides and engineering notes</h1>
          <p className="mt-5 text-pretty text-lg leading-8">
            Practical guides about dashboards, APIs, automation, SaaS structure, deployment, Vite production fixes and technical SEO.
          </p>
        </section>

        <GuideList locale="en" />
        <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl border p-6 transition duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-4">
                <BookOpenText className="" size={22} />
                <span className="rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.14em]">
                  {post.category}
                </span>
              </div>
              <h2 className="mt-5 text-2xl">{post.title}</h2>
              <p className="mt-3 text-sm leading-7">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition yy-button">
                Read note <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </section>
      </div>
    </div></Frame>
  );
}
