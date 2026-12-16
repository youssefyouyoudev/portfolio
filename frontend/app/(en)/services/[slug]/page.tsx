import {Frame} from "@/components/consultancy/Frame";
import { commercialServices } from "@/lib/consultancy";
import { CommercePage, commerceMetadata } from "@/components/consultancy/Pages";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, HelpCircle, Layers, Rocket, Wrench } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRelatedProjects, getServicePage, servicePageSlugs, servicePages } from "@/lib/service-content";
import { brandedTitle, legacyLanguages } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [...new Set([...servicePageSlugs, ...commercialServices.map(s=>s.slug)])].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  if (commercialServices.some(s=>s.slug===slug)) return commerceMetadata(`services/${slug}`,"en");
  const service = getServicePage(slug);

  return {
    title: { absolute: brandedTitle(service?.title ?? "Service") },
    description: service?.metaDescription,
    alternates: { canonical: service ? `/services/${service.slug}` : "/services", languages: service ? legacyLanguages(`/services/${service.slug}`) : undefined },
    openGraph: service
      ? {
          title: brandedTitle(service.title),
          description: service.metaDescription,
          url: `/services/${service.slug}`,
          type: "website",
          images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Youssef Youyou senior full stack developer portfolio" }],
        }
      : undefined,
    twitter: service
      ? {
          card: "summary_large_image",
          title: brandedTitle(service.title),
          description: service.metaDescription,
        }
      : undefined,
  };
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-emerald-200/75 bg-white/88 p-6 shadow-xl shadow-emerald-100/70 dark:border-white/10 dark:bg-white/[0.045] dark:shadow-none md:p-8 ${className}`}>
      {children}
    </div>
  );
}

function relatedBlogLinks(slug: string) {
  const defaults: [string, string][] = [
    ["Laravel API + React Dashboard Architecture", "/blog/laravel-api-react-dashboard-architecture"],
    ["SEO Checklist for Laravel and Next.js", "/blog/seo-checklist-laravel-nextjs"],
  ];
  const map: Record<string, [string, string][]> = {
    "web-developer-nador": [["SEO Checklist for Laravel and Next.js", "/blog/seo-checklist-laravel-nextjs"], ["From Excel Automation to Web Applications", "/blog/business-automation-from-excel-to-web-app"]],
    "laravel-developer-nador": [["Laravel API + React Dashboard Architecture", "/blog/laravel-api-react-dashboard-architecture"], ["Common Cloudflare, Nginx and Laravel Deployment Errors", "/blog/cloudflare-nginx-laravel-deployment-errors"]],
    "business-automation-nador": [["From Excel Automation to Web Applications", "/blog/business-automation-from-excel-to-web-app"], ["How I Build Admin Dashboards with Laravel and React", "/blog/build-admin-dashboard-laravel-react"]],
    "admin-dashboard-development": [["How I Build Admin Dashboards with Laravel and React", "/blog/build-admin-dashboard-laravel-react"], ["Laravel API + React Dashboard Architecture", "/blog/laravel-api-react-dashboard-architecture"]],
    "saas-development-morocco": [["Laravel SaaS Project Structure", "/blog/laravel-saas-project-structure"], ["Laravel API + React Dashboard Architecture", "/blog/laravel-api-react-dashboard-architecture"]],
    "business-automation-morocco": [["From Excel Automation to Web Applications", "/blog/business-automation-from-excel-to-web-app"], ["How I Build Admin Dashboards with Laravel and React", "/blog/build-admin-dashboard-laravel-react"]],
    "react-nextjs-developer-morocco": [["SEO Checklist for Laravel and Next.js", "/blog/seo-checklist-laravel-nextjs"], ["How to Fix Vite Assets Not Loading in Laravel Production", "/blog/fix-vite-assets-production-laravel"]],
    "laravel-developer-morocco": [["Laravel API + React Dashboard Architecture", "/blog/laravel-api-react-dashboard-architecture"], ["Deploy Laravel and Next.js on Ubuntu", "/blog/deploy-laravel-nextjs-ubuntu-nginx-pm2"]],
  };

  return map[slug] ?? defaults;
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  if (commercialServices.some(s=>s.slug===slug)) return <CommercePage path={`services/${slug}`}/>;
  const service = getServicePage(slug);
  if (!service) notFound();

  const relatedProjects = getRelatedProjects(service.relatedProjectSlugs);
  const relatedServices = service.relatedServiceSlugs
    .map((relatedSlug) => servicePages.find((item) => item.slug === relatedSlug))
    .filter(Boolean);
  const relatedBlogs = relatedBlogLinks(service.slug);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.h1,
      serviceType: service.focus,
      url: `https://www.youssefyouyou.com/services/${service.slug}`,
      areaServed: ["Morocco", "Nador", "Marrakech", "Remote"],
      provider: {
        "@type": "Person",
        name: "Youssef Youyou",
        jobTitle: "Senior Full-Stack Web Developer",
        url: "https://www.youssefyouyou.com",
      },
      description: service.metaDescription,
      knowsAbout: service.technologies,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.youssefyouyou.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://www.youssefyouyou.com/#services" },
        { "@type": "ListItem", position: 3, name: service.h1, item: `https://www.youssefyouyou.com/services/${service.slug}` },
      ],
    },
  ];

  return (
    <Frame locale="en"><div className="yy-container editorial">
      <JsonLd data={structuredData} />
      <div className="relative mx-auto max-w-7xl">


        <nav aria-label="Breadcrumb" className="mt-8 flex flex-wrap items-center gap-2 text-sm font-semibold">
          <Link href="/" className="">Home</Link>
          <span>/</span>
          <Link href="/#services" className="">Services</Link>
          <span>/</span>
          <span className="">{service.h1}</span>
        </nav>

        <div className="sticky top-3 z-20 mt-6 hidden items-center justify-between gap-4 rounded-full border p-2 lg:flex">
          <nav aria-label="Service table of contents" className="flex flex-wrap items-center gap-1 text-sm font-bold">
            {[
              ["#service-details", "Details"],
              ["#service-fit", "Fit"],
              ["#related-proof", "Proof"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="rounded-full px-4 py-2 transition">
                {label}
              </a>
            ))}
          </nav>
          <Link href="/work-with-me" className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition hover:-translate-y-0.5 yy-button">
            Request estimate <ArrowRight size={15} />
          </Link>
        </div>

        <nav aria-label="Service page guide" className="mt-6 grid gap-2 rounded-3xl border p-3 text-sm font-bold sm:grid-cols-4 lg:hidden">
          {[
            ["#service-details", "Details"],
            ["#service-fit", "Fit"],
            ["#related-proof", "Proof"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-2xl border px-4 py-3 text-center transition">
              {label}
            </a>
          ))}
        </nav>

        <section className="mt-8 grid gap-8 rounded-[2rem] border p-6 md:p-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em]">Service</p>
            <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">{service.h1}</h1>
            <p className="mt-5 text-pretty text-lg leading-8">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm transition hover:-translate-y-0.5 yy-button">
                Start a project <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition">
                View my work
              </Link>
            </div>
          </div>
          <Card>
            <p className="text-xs uppercase tracking-[0.24em]">Focus</p>
            <p className="mt-4 text-2xl">{service.focus}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span key={tech} className="rounded-full border px-3 py-1 text-sm font-semibold yy-button">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </section>

        <section id="service-details" className="mt-8 grid scroll-mt-28 gap-6 lg:grid-cols-3">
          <Card>
            <Wrench className="" />
            <h2 className="mt-4 text-2xl">Service details</h2>
            <ul className="mt-5 grid gap-3 text-sm leading-7">
              {service.details.map((item) => (
                <li key={item} className="flex gap-2"><BadgeCheck className="mt-0.5 shrink-0" size={16} />{item}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <Layers className="" />
            <h2 className="mt-4 text-2xl">Process</h2>
            <ol className="mt-5 grid gap-3 text-sm leading-7">
              {service.process.map((item, index) => (
                <li key={item} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs yy-button">{index + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </Card>
          <Card>
            <Rocket className="" />
            <h2 className="mt-4 text-2xl">Benefits</h2>
            <ul className="mt-5 grid gap-3 text-sm leading-7">
              {service.benefits.map((item) => (
                <li key={item} className="flex gap-2"><BadgeCheck className="mt-0.5 shrink-0" size={16} />{item}</li>
              ))}
            </ul>
          </Card>
        </section>

        <section id="service-fit" className="mt-8 grid scroll-mt-28 gap-6 lg:grid-cols-2">
          <Card>
            <p className="text-xs uppercase tracking-[0.24em]">Who This Is For</p>
            <h2 className="mt-3 text-2xl">Business fit and use cases</h2>
            <p className="mt-5 text-sm leading-7">
              This service is for businesses that need a practical web system, not vague decoration. It fits local Nador businesses, Morocco-wide companies, remote teams, founders and operations teams that need cleaner workflows, better visibility, stronger SEO structure, secure access or a maintainable platform.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {["Local business website", "Admin dashboard", "Laravel API", "React/Next.js interface", "SaaS MVP", "Business automation"].map((item) => (
                <span key={item} className="rounded-2xl border p-3 text-sm font-bold">{item}</span>
              ))}
            </div>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-[0.24em]">SEO Positioning</p>
            <h2 className="mt-3 text-2xl">Nador, Morocco and remote visibility</h2>
            <p className="mt-5 text-sm leading-7">
              The content strategy is three-level: Nador-first local visibility, Morocco-wide authority for Laravel, React, SaaS and dashboards, then international credibility for remote Laravel API, React dashboard and Next.js SEO website projects. The wording stays natural and avoids keyword stuffing.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Nador", "Morocco", "Marrakech", "Casablanca", "Rabat", "Tangier", "Remote"].map((item) => (
                <span key={item} className="rounded-full border px-3 py-1 text-xs uppercase tracking-[0.12em]">{item}</span>
              ))}
            </div>
          </Card>
        </section>

        <section id="related-proof" className="mt-8 grid scroll-mt-28 gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <Card>
            <p className="text-xs uppercase tracking-[0.24em]">Related Projects</p>
            <h2 className="mt-3 text-2xl">Relevant project proof</h2>
            <div className="mt-6 grid gap-3">
              {relatedProjects.map((project) => (
                <Link key={project!.slug} href={`/projects/${project!.slug}`} className="rounded-2xl border p-4 transition">
                  <h3 className="">{project!.title}</h3>
                  <p className="mt-2 text-sm leading-6">{project!.shortDescription}</p>
                </Link>
              ))}
            </div>
          </Card>
          <Card>
            <p className="text-xs uppercase tracking-[0.24em]">Related Services</p>
            <h2 className="mt-3 text-2xl">Useful next pages</h2>
            <div className="mt-6 grid gap-3">
              {relatedServices.map((related) => (
                <Link key={related!.slug} href={`/services/${related!.slug}`} className="inline-flex items-center justify-between gap-3 rounded-2xl border p-4 text-sm font-bold transition">
                  {related!.h1}
                  <ArrowRight size={15} />
                </Link>
              ))}
            </div>
          </Card>
        </section>

        <section id="faq" className="mt-8 scroll-mt-28 rounded-3xl border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.24em]">Related Blog Articles</p>
          <h2 className="mt-3 text-2xl">Technical articles connected to this service</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {relatedBlogs.map(([label, href]) => (
              <Link key={href} href={href} className="inline-flex items-center justify-between gap-3 rounded-2xl border p-4 text-sm font-bold transition">
                {label}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-3xl border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.24em]">FAQ</p>
          <h2 className="mt-3 text-2xl">Common questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border p-5">
                <summary className="flex cursor-pointer list-none items-start gap-3 outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                  <HelpCircle className="mt-0.5 shrink-0" size={18} />
                  <span className="flex-1">{faq.question}</span>
                  <span className="transition group-open:rotate-90">+</span>
                </summary>
                <p className="mt-3 pl-8 text-sm leading-7">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border p-6 text-center md:p-10">
          <h2 className="text-balance text-3xl md:text-4xl">Need a Laravel, React or Next.js developer for your business platform?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7">
            Send the workflow, business goal and ideal timeline. I will help shape it into a practical, production-ready web solution.
          </p>
          <Link href="/contact" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition yy-button">
            Let&apos;s build it <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div></Frame>
  );
}
