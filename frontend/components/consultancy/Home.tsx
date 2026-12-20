import { Suspense } from "react";
import { Hero } from "./Hero";
import { Workstation } from "./Workstation";
import { Process } from "./Process";
import { Lab } from "./Lab";
import professionalProfile from "@/content/consultancy-profile.json";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Network,
  ChartNoAxesColumnIncreasing,
  Workflow,
  Monitor,
} from "lucide-react";
import { ContactChannels } from "./ContactChannels";
import { ShareLinks } from "./ShareLinks";
import { Frame, ProjectCTA } from "./Frame";
import { Locale, localeIndex, localePath } from "@/lib/consultancy";
import { getCommercialCases, categoryLabel } from "@/lib/commercial-cases";
import { getCommercialCopy } from "@/lib/commercial-copy";
import { getCommercialServices } from "@/lib/commercial-services";
const icons = [
  Code2,
  Layers3,
  Workflow,
  Monitor,
  Network,
  ChartNoAxesColumnIncreasing,
];
export async function Home({ locale = "en" }: { locale?: Locale }) {
  const t = await getCommercialCopy(locale),
    index = localeIndex(locale);
  const projects = await getCommercialCases();
  const catalog = (await getCommercialServices()).filter((s) => s.visible);
  const tr = (en: string, fr: string, ar: string) => [en, fr, ar][index];
  const erp = projects.find((p) => p.slug === "erplus");
  const featured = projects
    .filter((p) => p !== erp && (p.featured || p.slug === "invoix"))
    .slice(0, 3);
  const specialties = [
    [
      "saas-development",
      "Custom software & SaaS",
      "Logiciels & SaaS",
      "البرمجيات ومنصات SaaS",
    ],
    [
      "custom-software-development",
      "ERP & business systems",
      "ERP & gestion",
      "أنظمة إدارة الأعمال",
    ],
    [
      "ai-automation",
      "AI & automation",
      "IA & automatisation",
      "الذكاء الاصطناعي والأتمتة",
    ],
    [
      "business-website-development",
      "Websites & digital experiences",
      "Sites & expériences web",
      "المواقع والتجارب الرقمية",
    ],
    [
      "api-development",
      "Integrations & APIs",
      "Intégrations & API",
      "التكامل والواجهات",
    ],
    [
      "maintenance-support",
      "Technical consulting & infrastructure",
      "Conseil & infrastructure",
      "الاستشارات والبنية التحتية",
    ],
  ];
  return (
    <Frame locale={locale}>
      <Hero locale={locale} featured={Boolean(erp)} />
      {/* Keep the server HTML and let React hydrate below-fold sections independently. */}
      <Suspense fallback={null}>
        {erp && (
          <section className="flagship" id="featured">
            <div className="flag-copy">
              <p className="yy-eyebrow">
                {tr("Featured project", "Projet phare", "مشروع مميز")}
              </p>
              <h2>
                {erp.title} <ArrowUpRight size={32} aria-hidden="true" />
              </h2>
              <h3>
                {tr(
                  "Enterprise resource planning and business management.",
                  "Planification des ressources et gestion d’entreprise.",
                  "تخطيط الموارد وإدارة الأعمال.",
                )}
              </h3>
              <p>
                {tr(
                  "One workspace for people, inventory, finance and collaboration, with AI assistance for daily operations.",
                  "Un espace de gestion des équipes, des stocks et des finances, avec une assistance IA au quotidien.",
                  "مساحة واحدة لإدارة الفرق والمخزون والمالية والتعاون بمساعدة الذكاء الاصطناعي.",
                )}
              </p>
              <Link
                prefetch={false}
                href={localePath(locale, "/projects/erplus")}
                className="yy-button"
              >
                {t.caseStudy}
                <ArrowUpRight size={17} />
              </Link>
            </div>
            {/* Send only the current language and the screens the laptop can display. */}
            <Workstation
              gallery={erp.gallery
                .filter(({ width, height }) => width > height)
                .map(({ id, src, width, height, alt, label, caption }) => ({
                  id,
                  src,
                  width,
                  height,
                  alt: alt[locale],
                  label: label[locale],
                  caption: caption[locale],
                }))}
            />
          </section>
        )}
      </Suspense>
      <Suspense fallback={null}>
        <section id="services" className="yy-container expertise">
          <div>
            <p className="yy-eyebrow">{t.servicesLabel}</p>
            <h2>
              {tr(
                "Digital solutions for your business.",
                "Des solutions pour votre entreprise.",
                "حلول رقمية لأعمالك.",
              )}
            </h2>
            <Link
              prefetch={false}
              className="yy-text-link"
              href={localePath(locale, "/services")}
            >
              {t.nav[1]} <ArrowRight size={16} />
            </Link>
          </div>
          {specialties.map(([slug, ...names], i) => {
            const Icon = icons[i];
            return (
              catalog.some((s) => s.slug === slug) && (
                <Link
                  prefetch={false}
                  key={slug}
                  href={localePath(locale, "/services/" + slug)}
                >
                  <Icon strokeWidth={1.5} />
                  <ArrowUpRight size={16} />
                  {names[index]}
                </Link>
              )
            );
          })}
        </section>
        <section id="projects" className="yy-container yy-section yy-work">
          <header className="yy-row-heading">
            <div>
              <p className="yy-eyebrow">{t.workLabel}</p>
              <h2>{t.workTitle}</h2>
            </div>
            <Link
              prefetch={false}
              href={localePath(locale, "/projects")}
              className="yy-text-link"
            >
              {t.allWork}
              <ArrowUpRight size={16} />
            </Link>
          </header>
          <div className="yy-work-grid">
            {featured.map((p, i) => (
              <article className={`yy-work-card yy-work-${i}`} key={p.slug}>
                <div className="yy-work-visual">
                  <span className="yy-work-number">
                    0{i + 1} / {categoryLabel(p.category, locale)}
                  </span>
                  {p.gallery[0] && (
                    <Image
                      className="yy-work-capture"
                      src={p.gallery[0].src}
                      alt={p.gallery[0].alt[locale]}
                      width={p.gallery[0].width}
                      height={p.gallery[0].height}
                      sizes="(max-width:900px) 94vw, 45vw"
                    />
                  )}
                </div>
                <div className="yy-work-content">
                  <span className="yy-status">{p.locales[locale].status}</span>
                  <h3>{p.title}</h3>
                  <p>{p.locales[locale].summary}</p>
                  <small>{p.stack.slice(0, 4).join(" · ")}</small>
                  <Link
                    prefetch={false}
                    href={localePath(locale, `/projects/${p.slug}`)}
                    className="yy-text-link"
                  >
                    {t.caseStudy}: {p.title}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="yy-caption">{t.resultsNote}</p>
        </section>
      </Suspense>
      <Suspense fallback={null}>
        <section className="yy-container yy-section yy-founder">
          <div className="yy-founder-image">
            <Image
              src="/brand/founder-original.png"
              alt="Youssef Youyou"
              fill
              sizes="(max-width: 760px) 100vw, 45vw"
            />
          </div>
          <div>
            <p className="yy-eyebrow">{t.founderLabel}</p>
            <h2>
              {tr(
                "The person behind the work.",
                "Derrière les projets.",
                "الشخص وراء العمل.",
              )}
            </h2>
            <p className="yy-profile-roles">
              {professionalProfile[locale].identity}
            </p>
            <p>{t.founderText}</p>
            <ul className="yy-why">
              {t.why.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              prefetch={false}
              className="yy-text-link"
              href={localePath(locale, "/about")}
            >
              {t.founderLink}
              <ArrowUpRight size={16} />
            </Link>
            <ContactChannels locale={locale} profilesOnly />
          </div>
        </section>
        <Lab locale={locale} />
        <section className="yy-container yy-section">
          <header className="yy-section-heading">
            <p className="yy-eyebrow">{t.processLabel}</p>
            <h2>{t.processTitle}</h2>
          </header>
          <Process locale={locale} />
        </section>
      </Suspense>
      <Suspense fallback={null}>
        <section className="yy-container yy-section yy-faq">
          <header>
            <p className="yy-eyebrow">{t.faqLabel}</p>
            <h2>{t.faqTitle}</h2>
            <Link
              prefetch={false}
              className="yy-text-link"
              href={localePath(locale, "/start-project")}
            >
              {t.cta}
              <ArrowRight size={16} />
            </Link>
          </header>
          <div>
            {t.faqs.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <ProjectCTA locale={locale} />
        <div className="yy-container">
          <ShareLinks
            locale={locale}
            path={localePath(locale)}
            title="YoussefYouyou — Software & AI Consultancy"
          />
        </div>
      </Suspense>
    </Frame>
  );
}
