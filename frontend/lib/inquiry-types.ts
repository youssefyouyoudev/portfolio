import {Locale,localePath} from "./consultancy";
export const inquiryTypes=["B2B website","E-commerce","Internal tool","Automation","SaaS","API integration","Other","Mobile app","Maintenance & support","Agency partnership"];
export const inquiryServices=[
 {slug:"website",type:"B2B website"},{slug:"e-commerce",type:"E-commerce"},
 {slug:"custom-software",type:"Internal tool"},{slug:"automation",type:"Automation"},
 {slug:"saas",type:"SaaS"},{slug:"api-integration",type:"API integration"},
 {slug:"other",type:"Other"},{slug:"mobile-app",type:"Mobile app"},
 {slug:"maintenance",type:"Maintenance & support"},{slug:"agency",type:"Agency partnership"},
];
export function inquiryPath(locale:Locale,service:string,market?:string){
 const selected=inquiryServices.find(item=>item.type===service);
 const path=localePath(locale,`/start-project${selected?`/${selected.slug}`:""}`);
 return market&&["MAD","EUR","USD"].includes(market)?`${path}?market=${market}`:path;
}
export const inquiryTypeLabels={
 en:["Business website","E-commerce","Custom software / internal tool","AI / business automation","SaaS / product","API integration / modernization","Other","Mobile application","Maintenance & support","Agency partnership"],
 fr:["Site professionnel","E-commerce","Logiciel métier / outil interne","IA / automatisation","SaaS / produit","API / modernisation","Autre","Application mobile","Maintenance et support","Partenariat agence"],
 ar:["موقع أعمال","تجارة إلكترونية","برمجيات مخصصة / أداة داخلية","ذكاء اصطناعي / أتمتة","SaaS / منتج","API / تحديث","غير ذلك","تطبيق للهاتف","الصيانة والدعم","شراكة وكالة"]
};
