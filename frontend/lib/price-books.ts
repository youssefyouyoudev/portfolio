export type Currency = "MAD" | "USD" | "EUR";
export type Offer = { id:string; name:string; amount:number | null; scope:string[]; recurring?:boolean; translations?:Record<"fr"|"ar",{name:string;scope:string[]}>; service?:string };
// These MAD starting prices preserve the previously published offers. New USD/EUR prices require owner approval.
export const publishedOffers: Offer[] = [
  {id:"landing",name:"Professional landing page",amount:1000,scope:["One responsive page, up to 5–6 sections","Contact flow and SEO foundations","Deployment and two revision rounds"]},
  {id:"local",name:"Local business presence",amount:2500,scope:["Landing page or compact business website","Services and contact journey","Local SEO foundations and deployment"]},
  {id:"business",name:"Business website",amount:4500,scope:["Up to five scoped pages","Responsive interface, about, services, contact and FAQ","SEO foundations and deployment"]},
  {id:"dashboard",name:"Dashboard / internal tool",amount:5000,scope:["Authentication and database-backed records","Scoped reports and business logic","Final quote depends on modules, permissions and integrations"]},
  {id:"saas",name:"SaaS MVP",amount:15000,scope:["Core product workflow, accounts and administration","Laravel API and React/Next.js frontend","Complex billing, mobile apps and integrations separately scoped"]},
  {id:"seo",name:"SEO & content improvements",amount:1500,recurring:true,scope:["Technical monitoring and content improvements","One or two scoped improvements per month","No guaranteed search ranking or AI visibility"]},
  {id:"automation",name:"AI & workflow automation",amount:null,service:"Automation",scope:["Map one repetitive workflow and its data sources","Prototype with human review and failure handling","Provider usage and access are scoped separately"],translations:{fr:{name:"IA et automatisation",scope:["Cartographier un processus répétitif et ses données","Prototype avec validation humaine et gestion des échecs","Usage des fournisseurs et accès définis séparément"]},ar:{name:"الذكاء الاصطناعي وأتمتة الإجراءات",scope:["تحديد إجراء متكرر ومصادر بياناته","نموذج بمراجعة بشرية ومعالجة الإخفاق","تُحدد تكاليف المزودين والصلاحيات بشكل منفصل"]}}},
  {id:"api",name:"API & system integration",amount:null,service:"API integration",scope:["Document the systems, permissions and data mapping","Implement a scoped integration with retry safeguards","Third-party limits and fees reviewed before quotation"],translations:{fr:{name:"API et intégration de systèmes",scope:["Documenter systèmes, droits et correspondance des données","Intégration définie avec protection des nouvelles tentatives","Limites et frais des tiers étudiés avant devis"]},ar:{name:"API وتكامل الأنظمة",scope:["توثيق الأنظمة والصلاحيات وربط البيانات","تكامل محدد مع حماية إعادة المحاولة","مراجعة حدود ورسوم الجهات الخارجية قبل التسعير"]}}},
  {id:"mobile",name:"Mobile application",amount:null,service:"Mobile app",scope:["Define the Android/iOS workflow and API requirements","Quote development, device testing and store submission separately","Handover, maintenance and store ownership agreed in the proposal"],translations:{fr:{name:"Application mobile",scope:["Définir le parcours Android/iOS et les besoins API","Développement, tests et publication définis dans le devis","Transfert, maintenance et propriété des comptes convenus dans le devis"]},ar:{name:"تطبيق للهاتف",scope:["تحديد مسار Android وiOS ومتطلبات API","تحديد التطوير واختبارات الأجهزة والنشر في العرض","الاتفاق على التسليم والصيانة وملكية حسابات المتاجر في العرض"]}}},
  {id:"maintenance",name:"Maintenance & support",amount:null,recurring:true,service:"Maintenance & support",scope:["Agree update, monitoring and backup responsibilities","Prioritized support within a written response window","Incidents, recovery and feature work scoped explicitly"],translations:{fr:{name:"Maintenance et support",scope:["Définir mises à jour, suivi et sauvegardes","Support priorisé selon une fenêtre écrite","Incidents, reprise et nouvelles fonctions définis explicitement"]},ar:{name:"الصيانة والدعم",scope:["الاتفاق على التحديثات والمراقبة والنسخ الاحتياطي","دعم مرتب حسب الأولوية ومدة استجابة مكتوبة","تحديد الحوادث والاستعادة والميزات الجديدة صراحة"]}}},
  {id:"agency",name:"Agency development partnership",amount:null,service:"Agency partnership",scope:["A scoped delivery milestone or ongoing development capacity","Review process, communication and source handover agreed first","Confidentiality and client-facing responsibilities agreed per project"],translations:{fr:{name:"Partenariat de développement agence",scope:["Une étape définie ou une capacité de développement continue","Validation, communication et transfert du code convenus","Confidentialité et responsabilités client définies par projet"]},ar:{name:"شراكة تطوير للوكالات",scope:["مرحلة تسليم محددة أو قدرة تطوير مستمرة","الاتفاق على المراجعة والتواصل وتسليم المصدر","تحديد السرية ومسؤوليات العميل لكل مشروع"]}}},
];
export type PriceBooks = Record<Currency,Offer[]>;
export const defaultPriceBooks:PriceBooks = { MAD:publishedOffers, USD:publishedOffers.map(x=>({...x,amount:null})), EUR:publishedOffers.map(x=>({...x,amount:null})) };
export async function getPriceBooks():Promise<PriceBooks> {
  try {
    const res=await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "https://api.youssefyouyou.com"}/api/settings`,{next:{revalidate:300},signal:AbortSignal.timeout(5000)});
    if(!res.ok) return defaultPriceBooks;
    const data=await res.json(); const value=data.consultancy_price_books;
    if(!value || typeof value!=="object") return defaultPriceBooks;
    const result={...defaultPriceBooks};
    for(const currency of ["MAD","USD","EUR"] as const) {
      if(Array.isArray(value[currency])) result[currency]=publishedOffers.map(offer=>{
        const item=value[currency].find((x:{id?:string})=>x.id===offer.id);
        const validText=(text:unknown):text is string=>typeof text==="string"&&text.trim().length>0&&text.length<=2000;
        const validScope=(scope:unknown):scope is string[]=>Array.isArray(scope)&&scope.length>0&&scope.length<=20&&scope.every(validText);
        if(item?.approved !== true || !(item.amount===null || (typeof item.amount==="number"&&Number.isFinite(item.amount)&&item.amount>=0)))return defaultPriceBooks[currency].find(x=>x.id===offer.id)!;
        const translations={...offer.translations};
        for(const locale of ["fr","ar"] as const){const translated=item.translations?.[locale];if(validText(translated?.name)&&validScope(translated?.scope))translations[locale]={name:translated.name,scope:translated.scope};}
        return {...offer,amount:item.amount,name:validText(item.name)?item.name:offer.name,scope:validScope(item.scope)?item.scope:offer.scope,translations:Object.keys(translations).length===2?translations as Offer["translations"]:offer.translations};
      });
    }
    return result;
  } catch {return defaultPriceBooks;}
}
