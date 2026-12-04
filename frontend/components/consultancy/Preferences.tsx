"use client";
import { useEffect } from "react";
import { Locale } from "@/lib/consultancy";
export function LocaleDocument({locale}:{locale:Locale}) {
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==="ar"?"rtl":"ltr";},[locale]);
 return null;
}
export function ResetAnalytics({locale}:{locale:Locale}) {
 return <button className="yy-button yy-button-secondary" onClick={()=>{try{localStorage.removeItem("yy-analytics-consent");}catch{}window.location.reload();}}>{locale==="fr"?"Modifier mon choix statistique":locale==="ar"?"تغيير خيار التحليلات":"Change analytics choice"}</button>;
}
