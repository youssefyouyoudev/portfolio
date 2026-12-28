"use client";
import {professionalContact} from "@/lib/professional-contact";
import {inquiryServices,inquiryTypes as types,inquiryTypeLabels as labels} from "@/lib/inquiry-types";
import { useSyncExternalStore, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { Locale, localePath } from "@/lib/consultancy";
import { attributionForInquiry } from "@/lib/attribution";
import { trackEvent } from "@/lib/analytics";
import { useMarket } from "@/components/consultancy/Market";
function subscribeQuery(update:()=>void){
  window.addEventListener("popstate",update);
  return ()=>window.removeEventListener("popstate",update);
}
const formCopy = {
  en: { steps:["Your project", "Scope & timing", "Contact details"], service:"What do you need?", description:"What would you like to build or improve?", budget:"Estimated budget", timeline:"Desired timeline", country:"Country or market", url:"Existing website (optional)", name:"Full name", email:"Email address", company:"Company (optional)", phone:"Phone (optional)", method:"Preferred contact method", language:"Preferred language", privacy:"I have read the privacy notice and agree to be contacted about this inquiry.", next:"Continue", back:"Back", send:"Send inquiry", sending:"Sending…", success:"Thank you. Your inquiry has been saved. I’ll review it and respond personally.", error:`Your inquiry could not be sent. Please check the highlighted fields and try again, or email ${professionalContact.email}.`, required:"Required fields are marked *.", optional:"Not sure yet", timelines:["Not sure yet", "As soon as practical", "Within 1–3 months", "Flexible"], methods:["Email", "Video call", "Phone"], validation:"Please check the information in this step.", review:"A preliminary website review covers usability, messaging, basic SEO and contact experience. It is not a security audit or comprehensive SEO analysis." },
  fr: { steps:["Votre projet", "Périmètre & délai", "Vos coordonnées"], service:"Quel est votre besoin ?", description:"Que souhaitez-vous créer ou améliorer ?", budget:"Budget estimé", timeline:"Délai souhaité", country:"Pays ou marché", url:"Site existant (facultatif)", name:"Nom complet", email:"Adresse e-mail", company:"Entreprise (facultatif)", phone:"Téléphone (facultatif)", method:"Contact préféré", language:"Langue préférée", privacy:"J’ai lu la notice de confidentialité et j’accepte d’être contacté au sujet de cette demande.", next:"Continuer", back:"Retour", send:"Envoyer ma demande", sending:"Envoi…", success:"Merci. Votre demande a été enregistrée. Je l’étudierai et vous répondrai personnellement.", error:`La demande n’a pas pu être envoyée. Vérifiez les champs et réessayez, ou écrivez à ${professionalContact.email}.`, required:"Les champs obligatoires sont marqués *.", optional:"Je ne sais pas encore", timelines:["Je ne sais pas encore", "Dès que possible", "Sous 1 à 3 mois", "Flexible"], methods:["E-mail", "Visioconférence", "Téléphone"], validation:"Veuillez vérifier les informations de cette étape.", review:"La revue préliminaire couvre l’ergonomie, le message, les bases SEO et le contact. Ce n’est ni un audit de sécurité ni une analyse SEO complète." },
  ar: { steps:["مشروعك", "النطاق والموعد", "معلومات التواصل"], service:"ما الذي تحتاجه؟", description:"ما الذي تريد بناءه أو تحسينه؟", budget:"الميزانية التقديرية", timeline:"الموعد المطلوب", country:"البلد أو السوق", url:"الموقع الحالي (اختياري)", name:"الاسم الكامل", email:"البريد الإلكتروني", company:"الشركة (اختياري)", phone:"الهاتف (اختياري)", method:"طريقة التواصل المفضلة", language:"اللغة المفضلة", privacy:"قرأت إشعار الخصوصية وأوافق على التواصل معي بشأن هذا الاستفسار.", next:"متابعة", back:"رجوع", send:"إرسال الاستفسار", sending:"جارٍ الإرسال…", success:"شكرًا. تم حفظ استفسارك. سأراجعه وأرد عليك شخصيًا.", error:`تعذر إرسال الاستفسار. راجع الحقول وحاول مجددًا أو راسل ${professionalContact.email}.`, required:"الحقول المطلوبة تحمل علامة *.", optional:"لست متأكدًا بعد", timelines:["لست متأكدًا بعد", "في أقرب وقت عملي", "خلال شهر إلى ثلاثة", "مرن"], methods:["البريد الإلكتروني", "مكالمة فيديو", "الهاتف"], validation:"يرجى مراجعة معلومات هذه الخطوة.", review:"تشمل المراجعة الأولية سهولة الاستخدام والرسالة وأساسيات البحث والتواصل. ليست تدقيقًا أمنيًا أو تحليلًا شاملًا لمحركات البحث." },
};
export function ContactForm({ locale = "en", kind: initialKind = "project", readServiceQuery = false, service = "", estimate = "", packageOptions = [] }: { locale?: Locale; kind?: "project" | "audit" | "automation" | "agency"; readServiceQuery?: boolean; service?: string; estimate?: string; packageOptions?:{id:string;name:string}[] }) {
  const t = formCopy[locale], formRef = useRef<HTMLFormElement>(null), heading = useRef<HTMLHeadingElement>(null);
  const noScriptFallback = <noscript><p>{locale === "fr" ? "Pour envoyer votre demande sans JavaScript, écrivez à " : locale === "ar" ? "لإرسال طلبك دون JavaScript، راسل " : "To send your inquiry without JavaScript, email "}<a href={`mailto:${professionalContact.email}`}>{professionalContact.email}</a>.</p><style>{`.yy-form input,.yy-form textarea,.yy-form select,.yy-form button{display:none!important}`}</style></noscript>;
  const started = useRef(false);
  const sending = useRef(false);
  const invalid = useRef(false);
  const requestKey = useRef<string | null>(null);
  const [market] = useMarket();
  // Keep the base form pre-renderable. Only legacy start-project links use
  // the service query. Path selections and subsequent visitor edits take priority.
  const search = useSyncExternalStore(subscribeQuery, () => window.location.search, () => "");
  const params = new URLSearchParams(search);
  const packageId = params.get("package");
  const services = params.getAll("service");
  const legacy = readServiceQuery && services.length === 1 && types.includes(services[0]) ? services[0] : "";
  const kind = legacy === "Automation" ? "automation" : initialKind;
  const initialService = service || legacy || (kind === "automation" ? "Automation" : kind === "agency" ? "Agency partnership" : "Other");
  const requestedPackage=packageOptions.find(p=>p.id===packageId);
  const [step,setStep] = useState(0), [status,setStatus] = useState("idle"), [error,setError] = useState(""), [fieldErrors,setFieldErrors] = useState<Record<string,string[]>>({});
  const [values,setValues] = useState<Record<string,FormDataEntryValue>>({ budget_range:"Not sure yet", preferred_language:locale });
  function save() { const next={project_type:initialService,...values,...(formRef.current?Object.fromEntries(new FormData(formRef.current).entries()):{})}; setValues(next); return next; }
  function move(next:number) { save(); setStep(next); setError(""); requestAnimationFrame(() => heading.current?.focus()); }
  function begin() {
    if (!started.current) {
      started.current=true;
      trackEvent("inquiry_started",{kind});
    }
    if(status==="error") requestKey.current=null;
  }
  function validationError(){
    // Native form validation can emit several invalid events in the same turn.
    if(invalid.current)return;
    invalid.current=true;
    window.setTimeout(()=>{invalid.current=false},0);
    trackEvent("inquiry_error",{kind,reason:"validation",step:String(step+1)});
  }
  async function submit(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(sending.current)return;
    const submission=save();
    if(!started.current)begin();
    if(kind !== "audit" && step<2) { move(step+1); return; }
    sending.current=true;
    setStatus("loading"); setError(""); setFieldErrors({});
    const attribution = attributionForInquiry();
    let reason = "network";
    try {
      requestKey.current ??= crypto.randomUUID();
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "https://api.youssefyouyou.com"}/api/contact`, { method:"POST", headers:{"Content-Type":"application/json",Accept:"application/json","Accept-Language":locale,"Idempotency-Key":requestKey.current}, body:JSON.stringify({...submission,inquiry_kind:kind,market,privacy_acknowledged:true,attribution,estimate_summary:[requestedPackage?`Requested package: ${requestedPackage.id} - ${requestedPackage.name}`:"",estimate||""].filter(Boolean).join("\n") || null}) });
      if(response.status!==201) {
        reason=response.status===422?"validation":response.status===429?"throttled":"server";
        const data = await response.json().catch(()=>({}));
        if(data.errors) { setFieldErrors(data.errors); const names=Object.keys(data.errors); const first=names.some(x=>["project_type","message","website_url"].includes(x))?0:names.some(x=>["budget_range","timeline","country_city"].includes(x))?1:2; setStep(first); }
        throw new Error("submission_failed");
      }
      setStatus("success");
      const service=inquiryServices.find(s=>s.type===submission.project_type)?.slug ?? "other";
      trackEvent("generate_lead", {kind,service,locale});
    } catch {
      sending.current=false;
      setStatus("error"); setError(t.error);
      trackEvent("inquiry_error",{kind,reason,step:String(step+1)});
    }
  }
  const field = (name:string,label:string,type="text",required=false,maxLength=160) => <label>{label}{required?" *":""}<input className="yy-field" name={name} type={type} required={required} maxLength={maxLength} defaultValue={String(values[name]??"")} autoComplete={name === "name" ? "name" : name === "email" ? "email" : name === "phone" ? "tel" : undefined} aria-invalid={!!fieldErrors[name]} />{fieldErrors[name] && <small role="alert">{locale === "en" ? fieldErrors[name][0] : t.validation}</small>}</label>;
  if(status === "success") return <div className="yy-success" role="status"><h2>{t.success}</h2></div>;
  if(kind === "audit") return <form ref={formRef} className="yy-form yy-panel" onSubmit={submit} onInvalid={validationError} onInput={begin}>
    {noScriptFallback}<h2 className="step-title">{locale === "fr" ? "Demander une revue" : locale === "ar" ? "طلب مراجعة الموقع" : "Request a website review"}</h2><p>{t.review}</p><small>{t.required}</small>
    {error && <p className="yy-error" role="alert">{error}</p>}
    <div className="yy-honeypot" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {field("website_url",locale === "fr" ? "URL du site" : locale === "ar" ? "رابط الموقع" : "Website URL","url",true,500)}
    {field("email",t.email,"email",true)}
    {field("name",locale === "fr" ? "Nom (facultatif)" : locale === "ar" ? "الاسم (اختياري)" : "Name (optional)","text",false,120)}
    {field("company",t.company)}
    <label>{locale === "fr" ? "Objectif (facultatif)" : locale === "ar" ? "الهدف (اختياري)" : "Objective (optional)"}<textarea className="yy-field" name="message" maxLength={3000} rows={3} aria-invalid={!!fieldErrors.message}/>{fieldErrors.message && <small role="alert">{t.validation}</small>}</label>
    <label className="yy-consent"><input type="checkbox" required name="privacy_acknowledged"/><span>{t.privacy} <Link className="yy-text-link" href={localePath(locale,"/privacy-policy")}>{locale === "fr" ? "Confidentialité" : locale === "ar" ? "الخصوصية" : "Privacy notice"}</Link></span></label>
    <button className="yy-button" type="submit" disabled={status === "loading"}>{status === "loading" ? t.sending : locale === "fr" ? "Demander ma revue gratuite" : locale === "ar" ? "اطلب مراجعتي المجانية للموقع" : "Request my free website review"}<Send size={16}/></button>
  </form>;
  return <form ref={formRef} className="yy-form yy-panel" onSubmit={submit} onInvalid={validationError} onInput={begin}><p><small>{t.required}</small></p><ol className="yy-form-progress">{t.steps.map((s,i)=><li key={s} aria-current={step===i?"step":undefined}>{i+1}. {s}</li>)}</ol>{noScriptFallback}<h2 ref={heading} tabIndex={-1} style={{fontSize:24,margin:0}}>{t.steps[step]}</h2>{error && <p className="yy-error" role="alert">{error}</p>}
    <div className="yy-honeypot" aria-hidden="true"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {requestedPackage&&<p className="yy-caption" data-requested-package={requestedPackage.id}>{locale==="fr"?"Périmètre demandé":locale==="ar"?"النطاق المطلوب":"Requested scope"}: {requestedPackage.name}</p>}
    {step===0 && <fieldset key="project" className="yy-stack"><label>{t.service} *<select className="yy-field" name="project_type" key={initialService} defaultValue={String(values.project_type ?? initialService)} required>{types.map((type,i)=><option key={type} value={type}>{labels[locale][i]}</option>)}</select></label><label>{t.description} *<textarea className="yy-field" name="message" placeholder={locale==="ar"?"ما المشكلة الحالية؟ ما الذي تريد أن يتمكن فريقك من فعله؟":locale==="fr"?"Quel obstacle rencontrez-vous ? Que doit pouvoir faire votre équipe ?":"What slows you down today? What should your team be able to do?"} required minLength={20} maxLength={3000} rows={5} defaultValue={String(values.message??"")} aria-invalid={!!fieldErrors.message}/><small>{locale === "fr" ? "20 à 3 000 caractères" : locale === "ar" ? "من 20 إلى 3000 حرف" : "20–3,000 characters"}</small></label>{field("website_url",t.url,"url",false,500)}</fieldset>}
    {step===1 && <fieldset key="scope" className="yy-stack"><label>{t.budget} *<select name="budget_range" className="yy-field" defaultValue={String(values.budget_range)}>{["Not sure yet","Small project","Medium project","Large project"].map((b,i)=><option key={b} value={b}>{i===0?t.optional:locale === "ar" ? ["","مشروع صغير","مشروع متوسط","مشروع كبير"][i] : locale === "fr" ? ["","Petit projet","Projet intermédiaire","Projet important"][i] : b}</option>)}</select></label><label>{t.timeline}<select name="timeline" className="yy-field" defaultValue={String(values.timeline??"Not sure yet")}>{["Not sure yet","As soon as practical","Within 1–3 months","Flexible"].map((v,i)=><option key={v} value={v}>{t.timelines[i]}</option>)}</select></label>{field("country_city",t.country)}{kind === "automation" && <>{field("current_tools",locale === "ar" ? "الأدوات الحالية" : locale === "fr" ? "Outils actuels" : "Current tools")}{field("business_goal",locale === "ar" ? "النتيجة المطلوبة" : locale === "fr" ? "Résultat souhaité" : "Desired outcome")}</>}</fieldset>}
    {step===2 && <fieldset key="contact" className="yy-stack">{field("name",t.name,"text",true,120)}{field("email",t.email,"email",true)}<div className="yy-two-columns">{field("company",t.company)}{field("phone",t.phone,"tel",false,40)}</div><label>{t.method}<select name="preferred_contact_method" className="yy-field" defaultValue={String(values.preferred_contact_method??"Email")}>{["Email","Google Meet","Phone call if needed"].map((v,i)=><option value={v} key={v}>{t.methods[i]}</option>)}</select></label><label>{t.language}<select className="yy-field" name="preferred_language" defaultValue={String(values.preferred_language)}><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option></select></label><label className="yy-consent"><input type="checkbox" required name="privacy_acknowledged" defaultChecked={values.privacy_acknowledged === "on"}/><span>{t.privacy} <Link className="yy-text-link" href={localePath(locale,"/privacy-policy")}>{locale === "ar" ? "الخصوصية" : locale === "fr" ? "Confidentialité" : "Privacy notice"}</Link></span></label></fieldset>}
    <div className="yy-form-buttons">{step>0?<button className="yy-button yy-button-secondary" type="button" disabled={status==="loading"} onClick={()=>move(step-1)}><ArrowLeft size={16}/>{t.back}</button>:<span/>}<button className="yy-button" type="submit" disabled={status==="loading"}>{status==="loading"?t.sending:step===2?t.send:t.next}{step===2?<Send size={16}/>:<ArrowRight size={16}/>}</button></div>
  </form>;
}
