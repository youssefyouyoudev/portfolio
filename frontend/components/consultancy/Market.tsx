"use client";
import { useEffect, useSyncExternalStore } from "react";
import { Currency } from "@/lib/price-books";
import { Locale } from "@/lib/consultancy";
const subscribe=(cb:()=>void)=>{window.addEventListener("yy-market",cb);window.addEventListener("storage",cb);return()=>{window.removeEventListener("yy-market",cb);window.removeEventListener("storage",cb);};};
const snapshot=():Currency=>{const query=new URLSearchParams(window.location.search).get("market");if(query==="MAD"||query==="USD"||query==="EUR")return query;try{const value=localStorage.getItem("yy-market");return value==="USD"||value==="EUR"?value:"MAD";}catch{return "MAD";}};
export function useMarket():[Currency,(value:Currency)=>void]{
 const currency=useSyncExternalStore(subscribe,snapshot,()=>"MAD" as Currency);
 useEffect(()=>{const query=new URLSearchParams(window.location.search).get("market");if(query==="MAD"||query==="USD"||query==="EUR")try{localStorage.setItem("yy-market",query);}catch{}},[currency]);
 return [currency,value=>{try{localStorage.setItem("yy-market",value);}catch{}const url=new URL(window.location.href);if(url.searchParams.has("market")){url.searchParams.set("market",value);window.history.replaceState(null,"",url);}window.dispatchEvent(new Event("yy-market"));}];
}
export function MarketPicker({locale}:{locale:Locale}){const[currency,setCurrency]=useMarket();return <select aria-label={locale==="fr"?"Marché et devise":locale==="ar"?"السوق والعملة":"Market and currency"} value={currency} onChange={e=>setCurrency(e.target.value as Currency)}>{["MAD","USD","EUR"].map(c=><option key={c}>{c}</option>)}</select>;}
