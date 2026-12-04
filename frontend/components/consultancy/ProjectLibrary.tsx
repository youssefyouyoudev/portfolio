"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Locale, localeIndex, localePath } from "@/lib/consultancy";

const projects = [
  {slug:"telenador",title:"TeleNador",category:"media",image:"/images/projects/telenador/home.webp",status:["Development prototype","Prototype de développement","نموذج تطوير"],description:["Arabic-first editorial platform with localized content, region navigation and guarded publishing routes.","Plateforme éditoriale en arabe : contenu localisé, régions et routes de publication protégées.","منصة تحرير بالعربية بمحتوى محلي ومناطق ومسارات نشر محمية."]},
  { slug:"erplus", title:"ERPlus", category:"business", image:"/images/projects/erplus/dashboard-light.webp", status:["Personal product · public website", "Produit personnel · site public", "منتج شخصي · موقع عام"], description:["People, stock, financial documents and project work in a company-scoped ERP.", "Équipe, stock, documents financiers et projets dans un ERP par entreprise.", "الموظفون والمخزون والمستندات المالية والمشاريع في ERP مرتبط بالشركة."] },
  { slug:"youssef-control", title:"Youssef Control", category:"internal", image:null, status:["Private internal tool", "Outil interne privé", "أداة داخلية خاصة"], description:["Website operations, constrained administrative actions and audit history. Infrastructure remains private.", "Opérations web, actions administratives contrôlées et historique d’audit. Infrastructure privée.", "عمليات المواقع وإجراءات إدارية محكومة وسجل تدقيق. البنية التحتية خاصة."] },
  { slug:"rifitv", title:"RiFiTV", category:"media", image:null, status:["Personal media platform", "Plateforme média personnelle", "منصة إعلامية شخصية"], description:["Responsive channel and match discovery with a Laravel content backend.", "Découverte responsive des chaînes et matchs avec un backend de contenu Laravel.", "تصفح متجاوب للقنوات والمباريات مع خلفية محتوى Laravel."] },
  { slug:"portfolio-admin-system", title:"Portfolio Admin System", category:"internal", image:null, status:["Internal content & lead system", "Outil interne de contenu et prospects", "نظام داخلي للمحتوى والطلبات"], description:["Laravel content management, protected lead follow-up and a Next.js public frontend.", "Gestion de contenu Laravel, suivi protégé des demandes et site public Next.js.", "إدارة محتوى Laravel ومتابعة طلبات محمية وواجهة عامة Next.js."] },
];

export function ProjectLibrary({locale="en"}:{locale?:Locale}) {
  const [filter,setFilter]=useState("all"), i=localeIndex(locale);
  const filters=[["all","All work","Tous les projets","جميع الأعمال"],["business","Business software","Logiciels métier","برمجيات الأعمال"],["internal","Internal tools","Outils internes","أدوات داخلية"],["media","Media","Média","إعلام"]];
  const visible=projects.filter(p=>filter==="all"||p.category===filter);
  return <><div className="yy-gallery-controls" aria-label={["Filter case studies","Filtrer les études de cas","تصفية دراسات الحالة"][i]}>{filters.map(f=><button className="yy-button yy-button-secondary" type="button" key={f[0]} aria-pressed={filter===f[0]} onClick={()=>setFilter(f[0])}>{f[i+1]}</button>)}</div><p role="status">{visible.length} {["case studies","études de cas","دراسات حالة"][i]}</p><div className="yy-two-columns">{visible.map(p=><article key={p.slug} className="yy-panel yy-library-card">{p.image?<Image src={p.image} alt={p.title+" — "+["actual isolated demo","démonstration réelle isolée","عرض فعلي معزول"][i]} width={1440} height={900} sizes="(max-width:760px) 94vw, 45vw"/>:<div className="yy-library-wordmark" aria-hidden="true">{p.title}<span>{["Product engineering","Ingénierie produit","هندسة المنتج"][i]}</span></div>}<p className="yy-status">{p.status[i]}</p><h2>{p.title}</h2><p>{p.description[i]}</p><Link className="yy-text-link" href={localePath(locale,`/projects/${p.slug}`)}>{["Read case study","Lire l’étude de cas","قراءة دراسة الحالة"][i]}</Link></article>)}</div></>;
}
