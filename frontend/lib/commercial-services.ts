import { commercialServices } from "./consultancy";
export async function getCommercialServices() {
 let custom:Record<string,{visible?:boolean;title?:string[];problem?:string[];deliverables?:string[]}>={};
 try{const res=await fetch(`${process.env.NEXT_PUBLIC_API_URL??"https://api.youssefyouyou.com"}/api/settings`,{next:{revalidate:300},signal:AbortSignal.timeout(5000)});if(res.ok)custom=(await res.json()).consultancy_service_catalog??{};}catch{}
 return commercialServices.map(s=>{
  const entry=custom[s.slug];
  const safe=(value:unknown,fallback:readonly string[]):readonly string[]=>Array.isArray(value)&&value.length===3&&value.every(v=>typeof v==="string"&&v.length>0&&v.length<=3000)?value:fallback;
  return {...s,visible:entry?.visible!==false,title:safe(entry?.title,s.title),problem:safe(entry?.problem,s.problem),deliverables:safe(entry?.deliverables,s.deliverables)};
 });
}
