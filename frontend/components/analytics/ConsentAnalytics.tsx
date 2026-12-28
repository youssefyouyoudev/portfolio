"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { analyticsConsent, saveAnalyticsConsent } from "@/lib/analytics";
import { usePathname } from "next/navigation";
import "./consent.css";

const copy = {
  en: ["Cookie settings","Allow optional analytics to measure visits and inquiries? Your form text stays out of analytics.","Reject optional","Accept all","Manage","Essential storage keeps preferences and requested features working.","Analytics and campaign attribution","Save preferences","Withdraw consent","Close"],
  fr: ["Gestion des cookies","Autorisez-vous la mesure des visites et des demandes ? Le contenu des formulaires reste exclu.","Tout refuser","Tout accepter","Gérer","Le stockage essentiel conserve vos préférences et les fonctions demandées.","Statistiques et attribution des campagnes","Enregistrer","Retirer mon accord","Fermer"],
  ar: ["إعدادات ملفات الارتباط","هل تسمح بقياس الزيارات والطلبات؟ لا تشمل الإحصاءات نصوص النماذج.","رفض الاختياري","قبول الكل","إدارة","يحفظ التخزين الضروري تفضيلاتك ويشغّل الخصائص المطلوبة.","التحليلات ومعرفة مصدر الحملات","حفظ التفضيلات","سحب الموافقة","إغلاق"],
};
const inactive = {
  en:"Optional analytics and campaign attribution are currently disabled. No choice is required.",
  fr:"Les mesures facultatives et l’attribution des campagnes sont désactivées. Aucun choix n’est nécessaire.",
  ar:"التحليلات الاختيارية وتتبع مصادر الحملات معطّلان حاليًا. لا تحتاج إلى اتخاذ أي إجراء.",
};
function subscribe(update:()=>void) {
  window.addEventListener("yy-consent",update);
  window.addEventListener("storage",update);
  return ()=>{window.removeEventListener("yy-consent",update);window.removeEventListener("storage",update);};
}
export function ConsentAnalytics() {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribe, analyticsConsent, () => "loading");
  const dialog = useRef<HTMLDialogElement>(null);
  const [optional,setOptional] = useState(false);
  const lang = pathname.split("/")[1];
  const locale = lang==="fr" || lang==="ar" ? lang : "en";
  const t = copy[locale];
  useEffect(()=>{
    const open = () => {
      setOptional(analyticsConsent()==="accepted");
      dialog.current?.showModal();
    };
    window.addEventListener("yy-preferences",open);
    return ()=>window.removeEventListener("yy-preferences",open);
  },[]);
  if (/^\/(?:admin|api)(?:\/|$)/.test(pathname)) return null;
  const choose = (allow:boolean) => {
    dialog.current?.close();
    saveAnalyticsConsent(allow ? "accepted":"declined");
  };
  return <>
    {consent==="pending" && <aside className="yy-consent-banner" lang={locale} dir={locale==="ar"?"rtl":"ltr"} aria-label={t[0]}>
      <p>{t[1]} <a style={{textDecoration:"underline"}} href={(locale==="en"?"":"/"+locale)+"/cookies"}>{t[0]}</a></p>
      <div className="yy-consent-buttons">
        <button type="button" data-consent="reject" onClick={()=>choose(false)}>{t[2]}</button>
        <button type="button" data-consent="accept" onClick={()=>choose(true)}>{t[3]}</button>
        <button type="button" data-consent="manage" onClick={()=>window.dispatchEvent(new Event("yy-preferences"))}>{t[4]}</button>
      </div>
    </aside>}
    <dialog ref={dialog} lang={locale} dir={locale==="ar"?"rtl":"ltr"} className="yy-cookie-dialog" aria-labelledby="cookie-title">
      <h2 id="cookie-title">{t[0]}</h2>
      <p>{t[5]}</p>
      {consent==="disabled" ? <p data-measurement="off">{inactive[locale]}</p> : <label><input type="checkbox" checked={optional} onChange={e=>setOptional(e.target.checked)} /> {t[6]}</label>}
      <div className="yy-consent-buttons">
        {consent!=="disabled" && <button type="button" data-consent="save" onClick={()=>choose(optional)}>{t[7]}</button>}
        {consent==="accepted" && <button type="button" data-consent="withdraw" onClick={()=>choose(false)}>{t[8]}</button>}
        <button type="button" onClick={()=>dialog.current?.close()}>{t[9]}</button>
      </div>
    </dialog>
  </>;
}
