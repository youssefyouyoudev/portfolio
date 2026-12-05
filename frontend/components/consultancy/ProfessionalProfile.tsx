import Link from "next/link";
import type { Metadata } from "next";
import content from "@/content/consultancy-profile.json";
import cases from "@/content/case-studies.json";
import { Locale, localePath } from "@/lib/consultancy";
import { professionalContact } from "@/lib/professional-contact";
import { ContactChannels } from "./ContactChannels";
import { Frame } from "./Frame";
import {CvDownloadButton} from "@/components/cv-download-button";

export const profilePdf = (locale:Locale) => `/cv/youssef-youyou-professional-profile-${locale}.pdf`;
export function profileMetadata(locale:Locale, download=false):Metadata {
 const t=content[locale],route=download?"/cv-download":"/cv",url=localePath(locale,route);
 const description={en:"Independent Software & AI Consultant for Moroccan and international businesses. Custom software, SaaS, websites and business automation.",fr:"Consultant indépendant en logiciels et IA pour les entreprises au Maroc et à l’international : applications, SaaS, sites web et automatisation.",ar:"مستشار مستقل في البرمجيات والذكاء الاصطناعي للشركات المغربية والدولية: تطبيقات مخصصة ومواقع ومنتجات SaaS وأتمتة الأعمال."}[locale];
 return {title:`${download?t.download:t.label} | YoussefYouyou`,description,
  alternates:{canonical:url,languages:{en:localePath("en",route),fr:localePath("fr",route),ar:localePath("ar",route),"x-default":localePath("en",route)}},
  openGraph:{title:t.label,description,url,images:[{url:`${professionalContact.website}opengraph-image`,width:1200,height:630,alt:"YoussefYouyou independent consultancy"}]},
  twitter:{card:"summary_large_image",title:t.label,description}};
}
export function ProfileDownloads({locale}:{locale:Locale}) {
 const t=content[locale];
 return <div className="yy-profile-downloads"><CvDownloadButton href={profilePdf(locale)} label={`${t.download} (PDF)`} source={`professional-profile-${locale}`} preparing={locale==="fr"?"Préparation...":locale==="ar"?"جارٍ التحضير...":"Preparing download..."}/><nav aria-label={t.languagesTitle}>{(["en","fr","ar"] as const).filter(l=>l!==locale).map(l=><a key={l} href={profilePdf(l)} hrefLang={l} lang={l}>{l==="en"?"English":l==="fr"?"Français":"العربية"} (PDF)</a>)}</nav></div>;
}
export function ProfessionalProfile({locale="en",download=false}:{locale?:Locale;download?:boolean}) {
 const t=content[locale];
 return <Frame locale={locale}><section className="yy-container yy-section yy-profile"><p className="yy-eyebrow">{t.label}</p><h1>{download?t.download:t.identity}</h1><p className="yy-profile-roles">{t.roles}</p><p className="yy-profile-intro">{t.intro}</p><ProfileDownloads locale={locale}/><ContactChannels locale={locale}/>
 {!download&&<><div className="yy-profile-grid"><article><h2>{t.valueTitle}</h2><p>{t.value}</p><h3>{t.audienceTitle}</h3><p>{t.audience}</p></article><article><h2>{t.servicesTitle}</h2><ul>{t.services.map(s=><li key={s}>{s}</li>)}</ul></article><article><h2>{t.expertiseTitle}</h2><ul>{t.expertise.map(s=><li key={s}>{s}</li>)}</ul><h3>{t.languagesTitle}</h3><ul>{t.languages.map(s=><li key={s}>{s}</li>)}</ul></article><article><h2>{t.modelsTitle}</h2><ul>{t.models.map(s=><li key={s}>{s}</li>)}</ul><p>{t.scope}</p></article></div>
 <h2>{t.casesTitle}</h2><div className="yy-profile-grid">{cases.projects.filter(p=>["erplus","ayakantana","youssef-control"].includes(p.slug)).map(p=><article key={p.slug}><h3><Link href={localePath(locale,`/projects/${p.slug}`)}>{p.title}</Link></h3><p>{p.locales[locale].summary}</p><small>{p.locales[locale].status}</small></article>)}</div><p>{t.evidence}</p>
 <h2>{t.experienceTitle}</h2>{t.experience.map(e=><article className="yy-profile-experience" key={e.title}><h3>{e.title}</h3><small>{e.date}</small><p>{e.text}</p></article>)}<h2>{t.methodTitle}</h2><ol>{t.method.map(s=><li key={s}>{s}</li>)}</ol></>}
 <div className="yy-profile-final"><h2>{t.contactTitle}</h2><Link className="yy-button" href={localePath(locale,"/start-project")}>{t.cta}</Link></div></section></Frame>;
}
