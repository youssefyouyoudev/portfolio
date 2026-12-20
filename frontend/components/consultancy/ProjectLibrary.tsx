"use client";
import {useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {Locale,localeIndex,localePath} from "@/lib/consultancy";
import {categoryLabel} from "@/lib/case-types";
import type {CaseCard} from "@/lib/case-types";

export function ProjectLibrary({locale="en",projects}:{locale?:Locale;projects:CaseCard[]}){
 const [filter,setFilter]=useState("all"),i=localeIndex(locale),categories=[...new Set(projects.map(p=>p.category))];
 const visible=projects.filter(p=>filter==="all"||p.category===filter);
 return <><div className="yy-gallery-controls" aria-label={["Filter case studies","Filtrer les études de cas","تصفية دراسات الحالة"][i]}><button className="yy-button yy-button-secondary" type="button" aria-pressed={filter==="all"} onClick={()=>setFilter("all")}>{["All work","Tous les projets","جميع الأعمال"][i]}</button>{categories.map(category=><button className="yy-button yy-button-secondary" key={category} type="button" aria-pressed={filter===category} onClick={()=>setFilter(category)}>{categoryLabel(category,locale)}</button>)}</div><p role="status">{visible.length} {["case studies","études de cas","دراسات حالة"][i]}</p><div className="yy-two-columns yy-case-library">{visible.map((p,index)=><article className="yy-panel yy-library-card" key={p.slug}>{p.cover?<Link className="yy-library-cover" href={localePath(locale,`/projects/${p.slug}`)} tabIndex={-1} aria-hidden="true"><Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} loading={index<2?"eager":"lazy"} fetchPriority={index<2?"high":"auto"} sizes="(max-width:760px) calc(100vw - 74px), (max-width:1200px) 42vw, 520px"/></Link>:null}<p className="yy-eyebrow">{categoryLabel(p.category,locale)}</p><p className="yy-status">{p.newsroomUrl ? <a className="underline" href={p.newsroomUrl}>{p.status} ↗</a> : p.status}</p><h2>{p.title}</h2><p>{p.summary}</p><Link className="yy-text-link" href={localePath(locale,`/projects/${p.slug}`)}>{["Read case study","Lire l’étude de cas","قراءة دراسة الحالة"][i]}: {p.title}</Link></article>)}</div></>;
}
