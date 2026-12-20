import type { Locale } from "./consultancy";
export type LocalizedText = Record<Locale,string>;
export type CaseImage = {id:string;src:string;width:number;height:number;label:LocalizedText;alt:LocalizedText;caption:LocalizedText;environment:"production"|"local_demo";capturedAt:string;publicationApproved:boolean};
export type CaseLocale = {headline:string;summary:string;status:string;context:string;objectives:string[];role:string;solution:string;workflows:{title:string;text:string}[];architecture:string[];decisions:string[];capabilities:string;limitations:string};
export type CommercialCase = {version:3;slug:string;title:string;category:string;classification:string;publicationApproved:boolean;featured:boolean;order:number;liveUrl:string|null;stack:string[];relatedServices:string[];locales:Record<Locale,CaseLocale>;gallery:CaseImage[]};
export type CaseCard = {newsroomUrl?:string;slug:string;title:string;category:string;status:string;summary:string;cover:CaseImage|null;featured:boolean};

export function categoryLabel(category:string,locale:Locale){const labels:Record<string,LocalizedText>={business:{en:"Business software / ERP",fr:"Logiciels métier / ERP",ar:"برمجيات الأعمال / ERP"},website:{en:"Websites",fr:"Sites web",ar:"المواقع"},infrastructure:{en:"Infrastructure",fr:"Infrastructure",ar:"البنية التحتية"},media:{en:"Media / publishing",fr:"Média / édition",ar:"الإعلام والنشر"},automation:{en:"AI / automation",fr:"IA / automatisation",ar:"الذكاء الاصطناعي والأتمتة"},mobile:{en:"Mobile",fr:"Mobile",ar:"الهاتف"}};return labels[category]?.[locale]??category;}
