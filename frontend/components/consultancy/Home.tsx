import { Hero } from "./Hero";
import professionalProfile from "@/content/consultancy-profile.json";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Code2, Globe2, Layers3, Network, ShieldCheck, Workflow, MapPin, MessageCircle, PanelsTopLeft } from "lucide-react";
import {ContactChannels} from "./ContactChannels";
import { ShareLinks } from "./ShareLinks";
import { Frame, ProjectCTA } from "./Frame";
import { commercialServices, Locale, localeIndex, localePath } from "@/lib/consultancy";
import { getCommercialCases, categoryLabel } from "@/lib/commercial-cases";
import { getCommercialCopy } from "@/lib/commercial-copy";
import { getCommercialServices } from "@/lib/commercial-services";
const icons = [PanelsTopLeft, Code2, Workflow, Layers3, Network, MessageCircle];
export async function Home({ locale = "en" }: { locale?: Locale }) {
  const t = await getCommercialCopy(locale), index = localeIndex(locale);
  const projects = await getCommercialCases();
  const catalog = (await getCommercialServices()).filter(s=>s.visible);
  const featured = projects.filter(p=>p.featured).slice(0,4);
  return <Frame locale={locale}>
    <Hero locale={locale}/>
    <div className="yy-container"><div className="yy-trust-bar">{t.facts.map((fact, i) => {const Icon = [MapPin, Globe2, Code2, MessageCircle][i]; return <div key={fact}><Icon size={24}/><span>{fact}</span></div>;})}</div></div>
    <section id="services" className="yy-container yy-section"><header className="yy-section-heading"><p className="yy-eyebrow">{t.servicesLabel}</p><h2>{t.servicesTitle}</h2><p>{t.servicesIntro}</p></header><div className="yy-service-grid">{catalog.map((s, i) => {const Icon = icons[i]??PanelsTopLeft; return <article className="yy-service" key={s.slug}><span className="yy-service-icon"><Icon size={25} strokeWidth={1.7}/></span><div><h3><Link href={localePath(locale, `/services/${s.slug}`)}>{s.title[index]}</Link></h3><p>{s.problem[index]}</p><span className="yy-service-detail">{s.deliverables[index]}</span><Link href={localePath(locale, `/services/${s.slug}`)} className="yy-text-link">{t.serviceLink}: {s.title[index]}<ArrowUpRight size={15}/></Link></div></article>;})}</div></section>
    <section id="projects" className="yy-container yy-section yy-work"><header className="yy-row-heading"><div><p className="yy-eyebrow">{t.workLabel}</p><h2>{t.workTitle}</h2></div><Link href={localePath(locale,"/projects")} className="yy-text-link">{t.allWork}<ArrowUpRight size={16}/></Link></header><div className="yy-work-grid">{featured.map((p,i)=><article className={`yy-work-card yy-work-${i}`} key={p.slug}><div className="yy-work-visual"><span className="yy-work-number">0{i+1} / {categoryLabel(p.category,locale)}</span>{p.gallery[0]&&<Image className="yy-work-capture" src={p.gallery[0].src} alt={p.gallery[0].alt[locale]} width={p.gallery[0].width} height={p.gallery[0].height} sizes="(max-width:760px) 94vw, 30vw"/>}</div><div className="yy-work-content"><span className="yy-status">{p.locales[locale].status}</span><h3>{p.title}</h3><p>{p.locales[locale].summary}</p><Link href={localePath(locale,`/projects/${p.slug}`)} className="yy-text-link">{t.caseStudy}: {p.title}<ArrowUpRight size={16}/></Link></div></article>)}</div><p className="yy-caption">{t.resultsNote}</p></section>
    <section className="yy-problems"><div className="yy-container yy-section"><header className="yy-section-heading"><p className="yy-eyebrow">{t.servicesLabel}</p><h2>{t.problemTitle}</h2></header><div className="yy-problem-grid">{t.problems.map((p, i) => <Link key={p} href={localePath(locale, `/services/${commercialServices[[0,2,1,4,3,5][i]].slug}`)}><span>0{i+1}</span><span className="yy-problem-label">{p}</span><ArrowUpRight size={21}/></Link>)}</div></div></section>
    <section className="yy-container yy-section"><header className="yy-section-heading"><p className="yy-eyebrow">{t.processLabel}</p><h2>{t.processTitle}</h2></header><ol className="yy-process">{t.steps.map(([title, text], i) => <li key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
    <section className="yy-container yy-offers"><header className="yy-row-heading"><h2>{t.offersTitle}</h2><Link href={localePath(locale, "/pricing")} className="yy-text-link">{t.pricing}<ArrowUpRight size={16}/></Link></header><div className="yy-offer-grid">{t.offers.map(([title, text], i) => <article key={title}><span className="yy-eyebrow">0{i+1}</span><h3>{title}</h3><p>{text}</p><Link href={localePath(locale, ["/services/business-website-development", "/start-project/automation", "/free-website-audit"][i])} className="yy-text-link">{title}<ArrowRight size={15}/></Link></article>)}</div></section>
    <section className="yy-container yy-section yy-founder"><div className="yy-founder-image"><Image src="/brand/founder.webp" alt="Youssef Youyou" fill sizes="(max-width: 760px) 100vw, 45vw"/></div><div><p className="yy-eyebrow">{t.founderLabel}</p><h2>{t.founderTitle}</h2><p className="yy-profile-roles">{professionalProfile[locale].identity}</p><p>{t.founderText}</p><ul className="yy-why">{t.why.map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul><Link className="yy-text-link" href={localePath(locale, "/about")}>{t.founderLink}<ArrowUpRight size={16}/></Link><ContactChannels locale={locale} profilesOnly/></div></section>
    <section className="yy-container yy-section yy-faq"><header><p className="yy-eyebrow">{t.faqLabel}</p><h2>{t.faqTitle}</h2><Link className="yy-text-link" href={localePath(locale, "/start-project")}>{t.cta}<ArrowRight size={16}/></Link></header><div>{t.faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
    <ProjectCTA locale={locale}/><div className="yy-container"><ShareLinks locale={locale} path={localePath(locale)} title="YoussefYouyou — Software & AI Consultancy"/></div>
  </Frame>;
}
