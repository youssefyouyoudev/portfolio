import {Frame} from "@/components/consultancy/Frame";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { growthTasks, growthWeeks } from "@/lib/seo-growth-plan";
import { seoKeywordMap } from "@/lib/seo-keywords";

export const metadata: Metadata = {
  title: "60-Day SEO and Hiring Roadmap | Youssef Youyou",
  description: "A public-safe 60-day SEO and hiring roadmap for improving Youssef Youyou's portfolio visibility, content depth and conversion.",
  alternates: { canonical: "/roadmap" },
  robots: { index: false, follow: true },
};

export default function RoadmapPage() {
  return (
    <Frame locale="en"><div className="yy-container editorial">
      <div className="relative mx-auto max-w-7xl">


        <section className="mt-10 rounded-[2rem] border p-6 md:p-10">
          <p className="text-xs uppercase tracking-[0.28em]">Public-safe execution plan</p>
          <h1 className="mt-4 text-balance text-4xl tracking-tight md:text-6xl">60-Day SEO + Hiring Growth Checklist</h1>
          <p className="mt-6 max-w-4xl text-lg leading-8">
            This roadmap turns the portfolio into a client and hiring acquisition machine by improving technical SEO, local Nador visibility, Morocco service pages, case studies, blog authority, backlinks, LinkedIn content, conversion and Search Console iteration.
          </p>
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {growthWeeks.map((week, index) => (
            <article key={week} className="rounded-3xl border p-5">
              <p className="text-xs uppercase tracking-[0.18em]">Week {index + 1}</p>
              <h2 className="mt-3 text-xl">{week}</h2>
              <div className="mt-4 grid gap-3">
                {growthTasks.filter((task) => task.dueWeek === index + 1).map((task) => (
                  <div key={task.title} className="rounded-2xl border p-4 text-sm">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 shrink-0" size={16} />
                      <div>
                        <p className="">{task.title}</p>
                        <p className="mt-1 text-xs">{task.pageAffected} - {task.status} - {task.priority}</p>
                        <p className="mt-2 text-xs leading-5">{task.expectedResult}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-3xl border p-6 md:p-8">
          <h2 className="text-2xl">Keyword clusters and target pages</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {seoKeywordMap.slice(0, 18).map((item) => (
              <Link key={item.keyword} href={item.targetPage} className="rounded-2xl border p-4 transition">
                <p className="text-sm">{item.keyword}</p>
                <p className="mt-1 text-xs">{item.cluster}</p>
                <p className="mt-2 text-xs leading-5">{item.intent}</p>
              </Link>
            ))}
          </div>
          <Link href="/work-with-me" className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm yy-button">
            Request Estimate <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div></Frame>
  );
}
