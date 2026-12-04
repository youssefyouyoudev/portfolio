"use client";
import { useEffect, useSyncExternalStore } from "react";
import {analyticsConsent,analyticsLocationAllowed,configureGoogleAnalytics} from "@/lib/analytics";
import Script from "next/script";
import { usePathname } from "next/navigation";
const subscribe = (cb: () => void) => { window.addEventListener("yy-consent", cb); return () => window.removeEventListener("yy-consent", cb); };
export function ConsentAnalytics() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribe, analyticsConsent, () => "pending");
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  useEffect(()=>configureGoogleAnalytics(),[consent,pathname]);
  if(/^\/(?:admin|api)(?:\/|$)/.test(pathname))return null;
  if (!ga && !plausible) return null;
  const choose = (value: string) => { try{localStorage.setItem("yy-analytics-consent", value);}catch{return;}window.dispatchEvent(new Event("yy-consent")); };
  if(consent==="accepted"&&!analyticsLocationAllowed())return null;
  if (consent === "accepted") return <>{ga && <Script id="yy-google-analytics" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga)}`} onReady={configureGoogleAnalytics} strategy="afterInteractive"/>} {plausible && <Script data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive"/>}</>;
  if (consent === "declined") return null;
  const lang = pathname.split("/")[1];
  const text = lang === "fr" ? ["Autoriser les statistiques anonymes de navigation ? Aucun contenu de formulaire n’est envoyé.", "Refuser", "Accepter"] : lang === "ar" ? ["هل تسمح بإحصاءات التصفح؟ لا نرسل محتوى النماذج.", "رفض", "قبول"] : ["Allow browsing analytics? Inquiry contents are never sent to analytics.", "Decline", "Accept"];
  return <aside className="yy-consent-banner" aria-label="Analytics preferences"><p>{text[0]}</p><button className="yy-button yy-button-secondary" onClick={() => choose("declined")}>{text[1]}</button><button className="yy-button" onClick={() => choose("accepted")}>{text[2]}</button></aside>;
}
