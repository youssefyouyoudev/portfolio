import type { MetadataRoute } from "next";
import { getBlogPosts, getProjects } from "@/lib/api";
import { getCommercialCases, reviewedCaseSlugs } from "@/lib/commercial-cases";
import { authorityPageSlugs } from "@/lib/authority-content";
import { locationPageSlugs } from "@/lib/location-content";
import { servicePageSlugs } from "@/lib/service-content";
import { siteUrl, legacyLanguages } from "@/lib/site";
import { commercialServices, localePath } from "@/lib/consultancy";
import { guideDate, guideParams, guidePath } from "@/lib/buyer-guides";

const contentLastModified = new Date("2026-12-04T00:00:00.000Z");

function availableDate(item: unknown) {
  if (!item || typeof item !== "object") return contentLastModified;
  const record = item as Record<string, unknown>;
  const value = record.updated_at ?? record.published_at ?? record.completed_at ?? record.created_at;
  if (typeof value !== "string") return contentLastModified;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? contentLastModified : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // API helpers catch network failures and return local project/blog fallbacks.
  const [legacyProjects, blogPosts, cases] = await Promise.all([getProjects(), getBlogPosts(), getCommercialCases()]);
  const projects=legacyProjects.filter(project=>!reviewedCaseSlugs().includes(project.slug));

  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: contentLastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/about`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/services`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/projects`, lastModified: contentLastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/blog`, lastModified: contentLastModified, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/pricing`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/services/developpement-saas-nador`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/hire-laravel-react-developer`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/local-web-developer-morocco`, lastModified: contentLastModified, changeFrequency: "monthly", priority: 0.9 },
    ...(["en","fr","ar"] as const).map(locale=>({url:`${siteUrl}${localePath(locale,"/cv")}`,lastModified:contentLastModified,changeFrequency:"monthly" as const,priority:0.6,alternates:{languages:{en:`${siteUrl}/cv`,fr:`${siteUrl}/fr/cv`,ar:`${siteUrl}/ar/cv`}}})),
  ];

  const pages: MetadataRoute.Sitemap = [
    ...staticPages,
    ...guideParams().flatMap(({slug}) => (["en","fr","ar"] as const).map(locale => ({
      url: siteUrl + guidePath(locale, slug),
      lastModified: new Date(guideDate),
      priority: 0.7,
    }))),
    ...(["en","fr","ar"] as const).flatMap(locale=>["/services/maintenance-support"].map(path=>({url:siteUrl+localePath(locale,path),lastModified:new Date("2026-12-04T00:00:00.000Z"),changeFrequency:"monthly" as const,priority:0.7}))),
    ...["solutions","start-project","free-website-audit","for-agencies","morocco","international","how-we-work","faq","project-estimate"].map(path=>({url:`${siteUrl}/${path}`,lastModified:new Date("2026-12-03"),priority:0.7})),
    ...commercialServices.map(s=>({url:`${siteUrl}/services/${s.slug}`,lastModified:new Date("2026-12-03"),priority:0.8})),
    ...(["fr","ar"] as const).flatMap(locale=>["","services","solutions","projects","pricing","about","blog","contact","start-project","free-website-audit","for-agencies","morocco","international","how-we-work","faq","project-estimate",...commercialServices.map(s=>`services/${s.slug}`)].map(path=>({url:`${siteUrl}${localePath(locale,path?`/${path}`:"")}`,lastModified:new Date("2026-12-03"),priority:path?0.7:0.9}))),
    ...authorityPageSlugs
      .filter((slug) => !["hire-laravel-react-developer"].includes(slug))
      .map((slug) => ({
        url: `${siteUrl}/${slug}`,
        lastModified: contentLastModified,
        changeFrequency: "monthly" as const,
        priority: slug.includes("/") ? 0.6 : 0.8,
      })),
    ...servicePageSlugs.map((slug) => ({
      url: `${siteUrl}/services/${slug}`,
      lastModified: contentLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...locationPageSlugs.map((slug) => ({
      url: `${siteUrl}/locations/${slug}`,
      lastModified: contentLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...cases.flatMap(project=>(["en","fr","ar"] as const).map(locale=>({url:siteUrl+localePath(locale,`/projects/${project.slug}`),lastModified:new Date("2026-12-04T00:00:00Z"),changeFrequency:"monthly" as const,priority:0.8}))),
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: availableDate(project),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: availableDate(post),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
  const unique=[...new Map(pages.map(page=>[page.url,page])).values()];
  const available=new Set(unique.map(page=>page.url));
  return unique.map(page=>{
    const legacy=legacyLanguages(new URL(page.url).pathname);
    if(legacy)return {...page,alternates:{languages:Object.fromEntries(Object.entries(legacy).map(([language,path])=>[language,siteUrl+path]))}};
    const path=new URL(page.url).pathname.replace(/^\/(fr|ar)(?=\/|$)/,"").replace(/\/$/,"");
    const languages=Object.fromEntries((["en","fr","ar"] as const).map(locale=>[locale,siteUrl+localePath(locale,path)]).filter(([,url])=>available.has(url)||url===siteUrl+"/"&&available.has(siteUrl)));
    return Object.keys(languages).length>1?{...page,alternates:{languages}}:page;
  });
}
