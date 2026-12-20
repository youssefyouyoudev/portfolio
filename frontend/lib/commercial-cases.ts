import seed from "@/content/case-studies.json";
import { Locale } from "./consultancy";

import type {CommercialCase,CaseCard} from "./case-types";
export type {LocalizedText,CaseImage,CaseLocale,CommercialCase,CaseCard} from "./case-types";
export {categoryLabel} from "./case-types";

export function publicProjectUrl(value:unknown):string|null {
  if(typeof value!=="string")return null;
  try {const url=new URL(value);if(url.protocol!=="https:"||url.username||url.password||/^(localhost|\d+\.\d+\.\d+\.\d+|\[)/i.test(url.hostname)||/\.(local|test|internal)$/i.test(url.hostname))return null;return url.toString();}catch{return null;}
}
const isPrototype = (image: import("./case-types").CaseImage) => image.environment === "local_demo" && image.capturedAt === "2026-12-04";

function reviewedCase(value:unknown):CommercialCase|null {
  if(!value||typeof value!=="object")return null;
  const p=value as CommercialCase;
  if(p.version!==3||p.publicationApproved!==true||!/^[-a-z0-9]+$/.test(p.slug)||!p.title||!p.locales)return null;
  for(const locale of ["en","fr","ar"] as const){const t=p.locales[locale];if(!t?.headline||!t.summary||!t.status||!t.context||!t.role||!Array.isArray(t.workflows)||!Array.isArray(t.architecture)||!Array.isArray(t.objectives)||!Array.isArray(t.decisions))return null;}
  const gallery=(Array.isArray(p.gallery)?p.gallery:[]).filter(image=>image.publicationApproved===true&&/^\/images\/projects\/[a-zA-Z0-9/_-]+\.(webp|avif|png)$/.test(image.src)&&image.width>0&&image.height>0&&image.alt?.en&&image.alt?.fr&&image.alt?.ar);
  // The published December captures predate the newsroom launch.
  if (p.slug === "telenador" && !p.liveUrl && gallery.some(isPrototype)) {
    const caption = {
      en: "Historical prototype captured 4 December 2026 with demonstration content.",
      fr: "Capture du prototype du 4 décembre 2026 avec du contenu de démonstration.",
      ar: "لقطة تاريخية للنموذج الأولي بتاريخ 4 ديسمبر 2026 بمحتوى تجريبي.",
    };
    return {
      ...p,
      liveUrl: "https://telenador.ma/",
      locales: {
        en: {...p.locales.en, status: "Live newsroom"},
        fr: {...p.locales.fr, status: "Site d’actualité en ligne"},
        ar: {...p.locales.ar, status: "الموقع الإخباري متاح الآن"},
      },
      gallery: gallery.map(image => isPrototype(image) ? {...image, caption} : image),
    };
  }
  return {...p,gallery,liveUrl:publicProjectUrl(p.liveUrl),stack:Array.isArray(p.stack)?p.stack:[],relatedServices:Array.isArray(p.relatedServices)?p.relatedServices:[]};
}

/** One reviewed seed feeds the existing CMS import and explicit isolated preview mode. */
export async function getCommercialCases():Promise<CommercialCase[]> {
  let values:unknown[];
  if(process.env.COMMERCIAL_CATALOG_SOURCE==="reviewed") {
    values=seed.projects;
  } else {
    const response=await fetch(`${process.env.NEXT_PUBLIC_API_URL??"https://api.youssefyouyou.com"}/api/projects`,{next:{revalidate:60,tags:["commercial-projects"]},signal:AbortSignal.timeout(5000)});
    if(!response.ok)throw new Error("The project catalog is temporarily unavailable.");
    const body=await response.json();
    if(body.meta?.commercial_catalog_version!==3)throw new Error("The reviewed project catalog must be imported before release.");
    values=Array.isArray(body.data)?body.data.map((record:{commercial?:unknown})=>record.commercial):[];
  }
  return values.map(reviewedCase).filter((p):p is CommercialCase=>p!==null).sort((a,b)=>a.order-b.order);
}
export function caseCards(projects:CommercialCase[],locale:Locale):CaseCard[]{return projects.map(p=>({newsroomUrl:p.slug==="telenador" ? p.liveUrl ?? undefined : undefined,slug:p.slug,title:p.title,category:p.category,status:p.locales[locale].status,summary:p.locales[locale].summary,cover:p.gallery[0]??null,featured:p.featured}));}
export function reviewedCaseSlugs(){return seed.projects.filter(p=>p.publicationApproved).map(p=>p.slug);}
