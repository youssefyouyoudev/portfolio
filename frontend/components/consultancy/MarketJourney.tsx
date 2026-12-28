import {inquiryPath} from "@/lib/inquiry-types";
import Image from "next/image";
import Link from "next/link";
import {Locale,localeIndex,localePath} from "@/lib/consultancy";
import {getCommercialCases} from "@/lib/commercial-cases";

export async function MarketJourney({market,locale}:{market:"morocco"|"international";locale:Locale}){
 const i=localeIndex(locale),tr=(values:string[])=>values[i],local=market==="morocco";
 const resources = locale==="ar" ? (local ? [["/ar/web-developer-nador","تطوير الويب في الناظور"]] : [])
   : locale==="fr" ? local ? [["/fr/developpeur-web-nador","Sites web à Nador"],["/fr/developpeur-laravel-maroc","Applications Laravel au Maroc"],["/fr/developpeur-react-nextjs-maroc","Interfaces React et Next.js au Maroc"]] : []
   : local ? [
     ["/local-web-developer-morocco","Local web development"],["/morocco-full-stack-developer","Full-stack delivery in Morocco"],
     ["/nador-full-stack-developer","Full-stack development in Nador"],["/services/admin-dashboard-developer-nador","Management dashboards in Nador"],
     ["/services/developpement-saas-nador","SaaS development in Nador"],["/services/full-stack-developer-morocco","Integrated application services"],
     ...["Agadir","Casablanca","Fez","Marrakech","Nador","Oujda","Rabat","Tangier"].map(city=>["/locations/web-developer-"+city.toLowerCase(),city])
   ] : [["/remote-full-stack-developer","Remote engineering"],["/hire-laravel-react-developer","Laravel and React delivery"],["/services/nextjs-saas-developer","Next.js SaaS engineering"]];
 const selected=(await getCommercialCases()).filter(p=>(local?["ayakantana","invoix"]:["erplus","youssef-control"]).includes(p.slug));
 const title=local?tr(["Start with the part of your business that needs attention.","Commencez par le point qui freine votre activité.","ابدأ بالجزء الذي يحتاج إلى تحسين في أعمالك."]):tr(["Make remote delivery easy to review.","Un travail à distance facile à vérifier.","اجعل التسليم عن بُعد سهل المراجعة."]);
 const steps=local?[
 tr(["Service business: make your offer, service area and contact path clear on mobile.","Entreprise de services : clarifier offre, zone d’intervention et contact sur mobile.","شركة خدمات: توضيح العرض ومنطقة الخدمة ومسار التواصل على الهاتف."]),
 tr(["Growing team: bring one sample spreadsheet or document to identify a useful first workflow.","Équipe en croissance : partir d’un tableur ou document exemple pour définir un premier processus utile.","فريق متنامٍ: تقديم جدول أو مستند نموذجي لتحديد أول إجراء مفيد."]),
 tr(["Agree a written MAD scope, responsibilities and review milestones in French or Arabic.","Définir par écrit périmètre en MAD, responsabilités et étapes de validation en français ou arabe.","الاتفاق كتابة على نطاق بالدرهم ومسؤوليات ومراحل مراجعة بالعربية أو الفرنسية."])
 ]:[
 tr(["Share the existing product, business goal, time zone and the people who approve delivery.","Partager produit existant, objectif, fuseau horaire et personnes responsables de la validation.","شارك المنتج الحالي والهدف والمنطقة الزمنية والأشخاص المسؤولين عن قبول التسليم."]),
 tr(["Review one scoped milestone through a demo, acceptance scenarios and an asynchronous written update.","Vérifier une étape définie avec démonstration, scénarios de validation et compte rendu écrit asynchrone.","راجع مرحلة محددة بعرض وسيناريوهات قبول وتحديث مكتوب يناسب اختلاف التوقيت."]),
 tr(["Agree independent USD/EUR pricing, repository access, handover and support before work starts.","Convenir d’un devis USD/EUR indépendant, des accès au dépôt, du transfert et du support avant démarrage.","اتفق على عرض مستقل بالدولار أو اليورو ووصول المستودع والتسليم والدعم قبل البداية."])
 ];
 return <section className="yy-section"><h2>{title}</h2><ol className="yy-list">{steps.map(step=><li key={step}>{step}</li>)}</ol><h3>{tr(["Relevant work you can inspect","Des réalisations à examiner","أعمال ذات صلة يمكنك فحصها"])}</h3><div className="yy-two-columns">{selected.map(p=><article className="yy-panel" key={p.slug}>{p.gallery[0]&&<Image src={p.gallery[0].src} alt={p.gallery[0].alt[locale]} width={p.gallery[0].width} height={p.gallery[0].height} sizes="(max-width:760px) 85vw, 40vw" style={{width:"100%",height:"auto",borderRadius:10}}/>}<p className="yy-status">{p.locales[locale].status}</p><h3>{p.title}</h3><p>{p.locales[locale].summary}</p><Link className="yy-text-link" href={localePath(locale,`/projects/${p.slug}`)}>{tr(["Read the case study","Lire l’étude de cas","اقرأ دراسة الحالة"])} ↗</Link></article>)}</div><div className="yy-hero-buttons" style={{marginTop:24}}><Link className="yy-button" href={inquiryPath(locale,local?"B2B website":"SaaS",local?"MAD":"USD")}>{tr(["Discuss a first milestone","Discuter d’une première étape","ناقش مرحلة أولى"])} ↗</Link><Link className="yy-button yy-button-secondary" href={localePath(locale,`/pricing?market=${local?"MAD":"USD"}`)}>{tr(["Review scope and pricing","Voir périmètre et tarifs","راجع النطاق والأسعار"])}</Link></div>
 {resources.length>0&&<details className="yy-evidence-note"><summary>{tr(["Development by specialty and location","Développement par spécialité et par ville","التطوير حسب التخصص والمدينة"])}</summary>
 <ul className="yy-list">{resources.map(([href,label])=><li key={href}><Link prefetch={false} className="yy-text-link" href={href}>{label}</Link></li>)}</ul></details>}
 </section>;
}
