"use client";
import { useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";
import { usePathname } from "next/navigation";
const subscribe = (cb: () => void) => { window.addEventListener("yy-consent", cb); return () => window.removeEventListener("yy-consent", cb); };
export function ConsentAnalytics() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribe, () => localStorage.getItem("yy-analytics-consent") ?? "pending", () => "pending");
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!ga && !plausible) return null;
  const choose = (value: string) => { localStorage.setItem("yy-analytics-consent", value); window.dispatchEvent(new Event("yy-consent")); };
  if (consent === "accepted") return <>{ga && <GoogleAnalytics gaId={ga}/>} {plausible && <Script data-domain={plausible} src="https://plausible.io/js/script.js" strategy="afterInteractive"/>}</>;
  if (consent === "declined") return null;
  const lang = pathname.split("/")[1];
  const text = lang === "fr" ? ["Autoriser les statistiques anonymes de navigation ? Aucun contenu de formulaire n’est envoyé.", "Refuser", "Accepter"] : lang === "ar" ? ["هل تسمح بإحصاءات التصفح؟ لا نرسل محتوى النماذج.", "رفض", "قبول"] : ["Allow browsing analytics? Inquiry contents are never sent to analytics.", "Decline", "Accept"];
  return <aside className="yy-consent-banner" aria-label="Analytics preferences"><p>{text[0]}</p><button className="yy-button yy-button-secondary" onClick={() => choose("declined")}>{text[1]}</button><button className="yy-button" onClick={() => choose("accepted")}>{text[2]}</button></aside>;
}
