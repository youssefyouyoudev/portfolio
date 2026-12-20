import {Frame} from "@/components/consultancy/Frame";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, ListChecks } from "lucide-react";
import { CopyCodeBlock } from "@/components/blog/CopyCodeBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBlogPost, legacyBlogSlugs } from "@/lib/api";
import { blogPosts } from "@/lib/data";
import { brandedTitle } from "@/lib/site";

export function generateStaticParams() {
  return [...blogPosts.map((post) => ({ slug: post.slug })), ...legacyBlogSlugs.map((slug) => ({ slug }))];
}

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  const ogImage = post && "ogImage" in post && typeof post.ogImage === "string"
    ? post.ogImage
    : "/opengraph-image";

  return {
    title: { absolute: brandedTitle(post?.title ?? "Technical Note") },
    description: post?.excerpt,
    alternates: { canonical: post ? `/blog/${post.slug}` : "/blog" },
    openGraph: post
      ? {
          title: brandedTitle(post.title),
          description: post.excerpt,
          url: `/blog/${post.slug}`,
          type: "article",
          images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
        }
      : undefined,
    twitter: post
      ? {
          card: "summary_large_image",
          title: brandedTitle(post.title),
          description: post.excerpt,
          images: [ogImage],
        }
      : undefined,
  };
}

export default async function BlogPost({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();
  const sections = "sections" in post && Array.isArray(post.sections) ? post.sections : [];
  const checklist = "checklist" in post && Array.isArray(post.checklist) ? post.checklist : post.points;
  const relatedProjects = "relatedProjects" in post && Array.isArray(post.relatedProjects) ? post.relatedProjects : [];
  const relatedServices = "relatedServices" in post && Array.isArray(post.relatedServices) ? post.relatedServices : [];
  const publishedDate = "2026-07-07";
  const updatedDate = "2026-07-07";
  const readingTime = Math.max(6, Math.ceil((sections.reduce((total, section) => total + section.body.join(" ").split(/\s+/).length, 0) + post.excerpt.split(/\s+/).length) / 180));
  const currentIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const previousPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `https://www.youssefyouyou.com/blog/${post.slug}`,
      datePublished: publishedDate,
      dateModified: updatedDate,
      timeRequired: `PT${readingTime}M`,
      author: {
        "@type": "Person",
        name: "Youssef Youyou",
        jobTitle: "Senior Full-Stack Web Developer",
        url: "https://www.youssefyouyou.com",
      },
      publisher: {
        "@type": "Person",
        name: "Youssef Youyou",
      },
      mainEntityOfPage: `https://www.youssefyouyou.com/blog/${post.slug}`,
      keywords: [post.category, "Laravel", "React", "Next.js", "dashboards", "deployment", "SEO"].join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.youssefyouyou.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.youssefyouyou.com/blog" },
        { "@type": "ListItem", position: 3, name: post.title, item: `https://www.youssefyouyou.com/blog/${post.slug}` },
      ],
    },
  ];

  return (
    <Frame locale="en"><div className="yy-container editorial">
      <JsonLd data={structuredData} />
      <div className="relative mx-auto max-w-4xl">


        <article className="rounded-[2rem] border p-6 md:p-10">
          <p className="text-sm uppercase tracking-[0.24em]">{post.category}</p>
          <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8">{post.excerpt}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.12em]">
            <span>Published {publishedDate}</span>
            <span>Updated {updatedDate}</span>
            <span>{readingTime} min read</span>
          </div>
          <div className="mt-8 rounded-2xl border p-5">
            <h2 className="text-xl font-bold">Table of contents</h2>
            <div className="mt-4 grid gap-2 text-sm leading-7">
              {(sections.length ? sections : [{ heading: "Key points" }]).map((section) => (
                <a key={section.heading} href={`#${section.heading.toLowerCase().replaceAll(" ", "-")}`} className="inline-flex items-center gap-2 font-semibold">
                  <ArrowRight size={14} /> {section.heading}
                </a>
              ))}
            </div>
          </div>

          {sections.length ? (
            <div className="mt-10 grid gap-8">
              {sections.map((section) => (
                <section key={section.heading} id={section.heading.toLowerCase().replaceAll(" ", "-")} className="min-w-0 scroll-mt-24">
                  <h2 className="text-2xl">{section.heading}</h2>
                  <div className="mt-4 grid gap-4 text-base leading-8">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.code ? <CopyCodeBlock code={section.code} /> : null}
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border p-5">
              <h2 className="text-xl font-bold">Key points</h2>
              <ul className="mt-4 grid gap-3 text-sm leading-7">
                {post.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <BadgeCheck className="mt-0.5 shrink-0" size={16} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <section className="mt-10 rounded-2xl border p-5">
            <ListChecks className="" />
            <h2 className="mt-3 text-xl font-bold">Final checklist</h2>
            <ul className="mt-4 grid gap-3 text-sm leading-7 sm:grid-cols-2">
              {checklist.map((item) => (
                <li key={item} className="flex gap-2">
                  <BadgeCheck className="mt-0.5 shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border p-5">
              <h2 className="text-xl font-bold">Related projects</h2>
              <div className="mt-4 grid gap-3 text-sm font-semibold">
                {relatedProjects.map((projectSlug) => (
                  <Link key={projectSlug} href={`/projects/${projectSlug}`}>View {projectSlug.replaceAll("-", " ")} case study</Link>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border p-5">
              <h2 className="text-xl font-bold">Related services</h2>
              <div className="mt-4 grid gap-3 text-sm font-semibold">
                {relatedServices.map((serviceSlug) => (
                  <Link key={serviceSlug} href={`/services/${serviceSlug}`}>Open {serviceSlug.replaceAll("-", " ")}</Link>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-10 rounded-2xl border p-6">
            <h2 className="text-2xl">Need help with something similar?</h2>
            <p className="mt-3 text-sm leading-7">
              If this article matches a deployment, dashboard, Laravel API, React frontend or SEO problem in your project, send me the context and I will help turn it into a practical technical scope.
            </p>
            <Link href="/work-with-me" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm transition hover:-translate-y-0.5 yy-button">
              Request estimate <ArrowRight size={15} />
            </Link>
          </section>

          {(previousPost || nextPost) && (
            <nav aria-label="Previous and next technical notes" className="mt-10 grid gap-4 md:grid-cols-2">
              {previousPost ? (
                <Link href={`/blog/${previousPost.slug}`} className="rounded-2xl border p-5 transition">
                  <span className="text-xs uppercase tracking-[0.18em]">Previous</span>
                  <span className="mt-2 block">{previousPost.title}</span>
                </Link>
              ) : <span />}
              {nextPost ? (
                <Link href={`/blog/${nextPost.slug}`} className="rounded-2xl border p-5 text-right transition">
                  <span className="text-xs uppercase tracking-[0.18em]">Next</span>
                  <span className="mt-2 block">{nextPost.title}</span>
                </Link>
              ) : <span />}
            </nav>
          )}
        </article>
      </div>
    </div></Frame>
  );
}
