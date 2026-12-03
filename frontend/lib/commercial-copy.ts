import { copy, Locale } from "./consultancy";
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type CommercialCopy = Widen<typeof copy.en>;
// Text-only settings preserve the translation shape. Unknown keys/HTML are never rendered as markup.
function sameShape(template:unknown,value:unknown):boolean {
 if(typeof template==="string") return typeof value==="string"&&value.length>0&&value.length<=10000;
 if(Array.isArray(template)) return Array.isArray(value)&&value.length===template.length&&template.every((v,i)=>sameShape(v,value[i]));
 return false;
}
export async function getCommercialCopy(locale:Locale):Promise<CommercialCopy> {
 const result={...copy[locale]} as unknown as Record<string,unknown>;
 try{
  const res=await fetch(`${process.env.NEXT_PUBLIC_API_URL??"https://api.youssefyouyou.com"}/api/settings`,{next:{revalidate:300},signal:AbortSignal.timeout(5000)});
  if(res.ok){const payload=await res.json();const custom=payload.consultancy_copy?.[locale];if(custom&&typeof custom==="object")for(const key of Object.keys(result)){if(sameShape(result[key],custom[key]))result[key]=custom[key];}}
 }catch{/* Published defaults keep the page usable when the API is unavailable. */}
 return result as unknown as CommercialCopy;
}
