import {Frame} from "@/components/consultancy/Frame";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HelpCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/seo/JsonLd";
import type { AuthorityPageContent } from "@/lib/authority-content";

export function AuthorityPage({ page }: { page: AuthorityPageContent }) {
  const url = `https://www.youssefyouyou.com/${page.slug}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: page.title,
      description: page.description,
      url,
      inLanguage: page.locale ?? "en",
      about: {
        "@type": "Person",
        name: "Youssef Youyou",
        jobTitle: "Senior Full-Stack Web Developer",
        url: "https://www.youssefyouyou.com",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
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
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
  ];

  return (
    <Frame locale={page.locale==="fr"?"fr":page.locale==="ar"?"ar":"en"}><div className="yy-container editorial">
      <JsonLd data={structuredData} />
      <div className="relative mx-auto max-w-7xl">


        <section className="mt-10 grid gap-8 rounded-[2rem] border p-6 md:p-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.28em]">{page.eyebrow}</p>
            <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">{page.h1}</h1>
            <p className="mt-6 text-pretty text-lg leading-8">{page.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm transition hover:-translate-y-0.5 yy-button">
                Start a Project <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition">
                View Case Studies
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.24em]">Positioning</p>
            <p className="mt-4 text-2xl">Laravel, React, Next.js, SaaS platforms, dashboards, APIs, business automation, SEO and production deployment.</p>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          {page.sections.map((section) => (
            <article key={section.title} className="rounded-3xl border p-6 md:p-8">
              <BadgeCheck className="" />
              <h2 className="mt-4 text-2xl">{section.title}</h2>
              <div className="mt-4 grid gap-4 text-sm leading-7">
                {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.items ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span key={item} className="rounded-full border px-3 py-1 text-xs font-bold">{item}</span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-3xl border p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.24em]">FAQ</p>
          <h2 className="mt-3 text-2xl">Frequently asked questions</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {page.faqs.map((faq) => (
              <article key={faq.question} className="rounded-2xl border p-5">
                <HelpCircle className="" size={18} />
                <h3 className="mt-3">{faq.question}</h3>
                <p className="mt-2 text-sm leading-7">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] border p-6 md:p-8">
            <h2 className="text-3xl">{page.cta}</h2>
            <p className="mt-4 text-sm leading-7">Use the form with your city, budget range, timeline, current problem and business goal. That gives enough context for a serious technical reply.</p>
          </div>
          <ContactForm locale={page.locale==="fr"?"fr":page.locale==="ar"?"ar":"en"}/>
        </section>
      </div>
    </div></Frame>
  );
}
