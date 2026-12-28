import {ShareLinks} from "./ShareLinks";
import {inquiryPath} from "@/lib/inquiry-types";
import Image from "next/image";
import Link from "next/link";
import type {Metadata} from "next";
import {Frame,ProjectCTA} from "./Frame";
import {CaseGallery} from "./CaseGallery";
import {CommercialCase,categoryLabel,getCommercialCases} from "@/lib/commercial-cases";
import {Locale,localeIndex,localePath,commercialServices} from "@/lib/consultancy";
import {JsonLd} from "@/components/seo/JsonLd";
import {siteUrl} from "@/lib/site";

export async function caseMetadata(slug:string,locale:Locale):Promise<Metadata>{
 const p=(await getCommercialCases()).find(p=>p.slug===slug);if(!p)return {title:"Case study",robots:{index:false}};
 const t=p.locales[locale],url=localePath(locale,`/projects/${p.slug}`),image=p.gallery[0];
 const topic=slug==="rifitv"?["Match schedules and competitions","Calendrier des matchs et compétitions","جدول المباريات والبطولات"]:slug==="rifimedia"?["Smart TV support in Morocco","Assistance Smart TV au Maroc","دعم التلفاز الذكي بالمغرب"]:null;
 const title=topic?`${p.title} — ${topic[localeIndex(locale)]}`:`${p.title} — ${["Case Study","Étude de cas","دراسة حالة"][localeIndex(locale)]}`;
 return {title:`${title} | YoussefYouyou`,description:t.summary,alternates:{canonical:url,languages:{en:`/projects/${p.slug}`,fr:`/fr/projects/${p.slug}`,ar:`/ar/projects/${p.slug}`,"x-default":`/projects/${p.slug}`}},openGraph:{title,description:t.summary,url,type:"article",locale:locale==="ar"?"ar_MA":locale==="fr"?"fr_MA":"en_US",images:image?[{url:image.src,width:image.width,height:image.height,alt:image.alt[locale]}]:undefined},twitter:{card:"summary_large_image",title,description:t.summary,images:image?[image.src]:undefined}};
}
export function CaseStudy({project:p,locale="en"}:{project:CommercialCase;locale?:Locale}){
 const i=localeIndex(locale),t=p.locales[locale],tr=(s:readonly string[])=>s[i],cover=p.gallery[0];
 const media=p.slug==="rifitv"||p.slug==="rifimedia";
 const gallery=<section className="yy-section"><h2>{tr(["Explore the actual interface","Explorer l’interface réelle","استكشف الواجهة الفعلية"])}</h2><CaseGallery images={p.gallery} locale={locale} title={p.title}/></section>;
 const sections=[[tr(["Business context","Contexte métier","سياق الأعمال"]),t.context],[tr(["My contribution","Ma contribution","مساهمتي"]),t.role]];
 return <Frame locale={locale}><article className="yy-container yy-case-study" data-media-case={media||undefined}>
 {media&&<JsonLd data={{"@context":"https://schema.org","@type":"Article",headline:t.headline,description:t.summary,inLanguage:locale,mainEntityOfPage:`${siteUrl}${localePath(locale,`/projects/${p.slug}`)}`,image:p.gallery.map(item=>siteUrl+item.src),author:{"@type":"Person","@id":siteUrl+"/#person",name:"Youssef Youyou",url:siteUrl+localePath(locale,"/about")}}}/>}
 <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${siteUrl}${localePath(locale,"/")}`},{"@type":"ListItem",position:2,name:tr(["Case studies","Études de cas","دراسات الحالة"]),item:`${siteUrl}${localePath(locale,"/projects")}`},{"@type":"ListItem",position:3,name:p.title,item:`${siteUrl}${localePath(locale,`/projects/${p.slug}`)}`}]}}/>
 <header className="yy-case-hero"><div><Link className="yy-text-link" href={localePath(locale,"/projects")}>{tr(["All case studies","Toutes les études de cas","جميع دراسات الحالة"])}</Link><p className="yy-eyebrow">{p.title} · {categoryLabel(p.category,locale)}</p><h1>{t.headline}</h1><p>{t.summary}</p><p className="yy-status">{t.status}</p><div className="yy-hero-buttons"><Link className="yy-button" href={inquiryPath(locale,p.category==="website"?"B2B website":p.slug==="erplus"?"SaaS":"Internal tool")}>{media?tr(p.slug==="rifitv"?["Plan a scheduling platform","Concevoir un calendrier en ligne","خطّط لمنصة مواعيد"]:["Plan a customer support site","Créer un site d’assistance","خطّط لموقع دعم العملاء"]):tr(["Discuss a similar project","Discuter d’un projet similaire","ناقش مشروعًا مشابهًا"])}</Link>{p.liveUrl&&<a className="yy-button yy-button-secondary" href={p.liveUrl}>{tr(["Visit the live website","Visiter le site en ligne","زيارة الموقع الفعلي"])}</a>}</div></div>{cover&&<figure className="yy-case-cover"><Image src={cover.src} alt={cover.alt[locale]} width={cover.width} height={cover.height} loading="eager" fetchPriority="high" sizes="(max-width:760px) 94vw, 52vw"/><figcaption>{cover.caption[locale]}</figcaption></figure>}</header>
 <div className="yy-two-columns">{sections.map(([title,text])=><section className="yy-panel" key={title}><h2>{title}</h2><p>{text}</p></section>)}</div>
 {!media&&gallery}
 <section><h2>{tr(["A workflow around the business need","Un parcours autour du besoin métier","إجراء مبني على حاجة العمل"])}</h2><p>{t.solution}</p><div className="yy-three-columns">{t.workflows.map(w=><section className="yy-panel" key={w.title}><h3>{w.title}</h3><p>{w.text}</p></section>)}</div></section>
 <section className="yy-section"><h2>{tr(["Architecture and engineering decisions","Architecture et choix techniques","البنية والقرارات الهندسية"])}</h2><ol className="yy-architecture">{t.architecture.map(layer=><li key={layer}>{layer}</li>)}</ol><p className="yy-caption" dir="ltr">{p.stack.join(" · ")}</p><ul className="yy-list">{t.decisions.map(item=><li key={item}>{item}</li>)}</ul></section>
 {media&&gallery}
 <section className="yy-panel"><h2>{tr(["Demonstrated capabilities","Capacités démontrées","القدرات المثبتة"])}</h2><p>{t.capabilities}</p><details className="yy-evidence-note"><summary>{tr(["Evidence and scope notes","Preuves et périmètre","ملاحظات الأدلة والنطاق"])}</summary><p>{t.limitations}</p></details></section>
 <section className="yy-section"><h2>{tr(["Bring this thinking to your project","Appliquer cette approche à votre projet","تطبيق هذه المقاربة على مشروعك"])}</h2><div className="yy-gallery-controls">{p.relatedServices.map(slug=><Link className="yy-button yy-button-secondary" key={slug} href={localePath(locale,`/services/${slug}`)}>{commercialServices.find(s=>s.slug===slug)?.title[i]??tr(["Maintenance & support","Maintenance & support","الصيانة والدعم"])}</Link>)}</div>{p.slug==="erplus"&&<Link className="yy-text-link" href={inquiryPath(locale,"SaaS")}>{tr(["Need a similar business system? Discuss your project.","Besoin d’un système métier similaire ? Parlons de votre projet.","هل تحتاج نظام أعمال مشابهًا؟ ناقش مشروعك."])}</Link>}</section>
 <ShareLinks locale={locale} path={localePath(locale,`/projects/${p.slug}`)} title={p.title}/></article><ProjectCTA locale={locale}/></Frame>;
}
