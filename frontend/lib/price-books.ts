export type Currency = "MAD" | "USD" | "EUR";
export type Offer = { id:string; name:string; amount:number | null; scope:string[]; recurring?:boolean };
// These MAD starting prices preserve the previously published offers. New USD/EUR prices require owner approval.
export const publishedOffers: Offer[] = [
  {id:"landing",name:"Professional landing page",amount:1000,scope:["One responsive page, up to 5–6 sections","Contact flow and SEO foundations","Deployment and two revision rounds"]},
  {id:"local",name:"Local business presence",amount:2500,scope:["Landing page or compact business website","Services and contact journey","Local SEO foundations and deployment"]},
  {id:"business",name:"Business website",amount:4500,scope:["Up to five scoped pages","Responsive interface, about, services, contact and FAQ","SEO foundations and deployment"]},
  {id:"dashboard",name:"Dashboard / internal tool",amount:5000,scope:["Authentication and database-backed records","Scoped reports and business logic","Final quote depends on modules, permissions and integrations"]},
  {id:"saas",name:"SaaS MVP",amount:15000,scope:["Core product workflow, accounts and administration","Laravel API and React/Next.js frontend","Complex billing, mobile apps and integrations separately scoped"]},
  {id:"seo",name:"SEO & content improvements",amount:1500,recurring:true,scope:["Technical monitoring and content improvements","One or two scoped improvements per month","No guaranteed search ranking or AI visibility"]},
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
        return item?.approved === true && (item.amount===null || (typeof item.amount==="number" && Number.isFinite(item.amount) && item.amount>=0)) ? {...offer,amount:item.amount} : offer && defaultPriceBooks[currency].find(x=>x.id===offer.id)!;
      });
    }
    return result;
  } catch {return defaultPriceBooks;}
}
