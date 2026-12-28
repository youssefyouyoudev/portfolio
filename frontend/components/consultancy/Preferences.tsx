"use client";
import { useEffect } from "react";
import { Locale } from "@/lib/consultancy";
export function LocaleDocument({locale}:{locale:Locale}) {
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==="ar"?"rtl":"ltr";},[locale]);
 return null;
}
export function ResetAnalytics({locale,compact=false}:{locale:Locale;compact?:boolean}) {
 return <button type="button" className={compact?"yy-cookie-control":"yy-button yy-button-secondary"} data-consent="manage" onClick={()=>window.dispatchEvent(new Event("yy-preferences"))}>
  {locale==="fr"?"Gérer les cookies":locale==="ar"?"إدارة ملفات الارتباط":"Cookie settings"}
 </button>;
}
