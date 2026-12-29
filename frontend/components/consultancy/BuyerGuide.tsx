import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "./Frame";
import { LazyChat } from "@/components/chatbot/LazyChat";
import { JsonLd } from "@/components/seo/JsonLd";
import articles from "@/content/buyer-guides.json";
import { commercialServices, copy, localeIndex, localePath, type Locale } from "@/lib/consultancy";
import { buyerGuide, guideDate, guidePath } from "@/lib/buyer-guides";
import { inquiryPath } from "@/lib/inquiry-types";
import { pageMetadata, siteUrl } from "@/lib/site";
import styles from "./BuyerGuide.module.css";

const labels = {
  en: ["Software buyer guides", "Project example", "Further reading", "Compare scopes and starting prices"],
  fr: ["Guides pour choisir un logiciel", "Exemple de réalisation", "Pour approfondir", "Comparer les prestations et les tarifs de départ"],
  ar: ["أدلة اختيار البرمجيات", "مثال من المشاريع", "للمزيد من التفاصيل", "قارن الخدمات والأسعار الأولية"],
};

const projects: Record<string, string> = {
  erplus: "ERPlus", talibconnect: "Talib Connect", invoix: "Invoix",
  "youssef-control": "Youssef Control", ayakantana: "AyaKantana",
};

export function GuideList({ locale }: { locale: Locale }) {
  return <section className={styles.directory} id="guides">
    <h2>{labels[locale][0]}</h2>
    <ul>
      {articles.map(({ slug, copy }) => <li key={slug}>
        <Link prefetch={false} href={guidePath(locale, slug)}>{copy[locale].title}</Link>
      </li>)}
    </ul>
  </section>;
}

export function guideMetadata(locale: Locale, slug: string): Metadata {
  const { text } = buyerGuide(locale, slug);
  const path = guidePath(locale, slug);
  const meta = pageMetadata({ title: text.title, description: text.description, path });
  return {
    ...meta,
    alternates: {
      canonical: path,
      languages: {
        en: guidePath("en", slug), fr: guidePath("fr", slug), ar: guidePath("ar", slug),
        "x-default": guidePath("en", slug),
      },
    },
    openGraph: {
      ...meta.openGraph, type: "article", publishedTime: guideDate,
      authors: [siteUrl + localePath(locale, "/about")],
      locale: { en: "en_US", fr: "fr_MA", ar: "ar_MA" }[locale],
    },
  };
}

export function BuyerGuide({ locale, slug }: { locale: Locale; slug: string }) {
  const { text, service, project, reference } = buyerGuide(locale, slug);
  const offering = commercialServices.find(s => s.slug === service)!;
  const [category, example, reading, prices] = labels[locale];
  const blog = localePath(locale, "/blog");
  const about = localePath(locale, "/about");
  const projectPath = localePath(locale, "/projects/" + project);
  const url = siteUrl + guidePath(locale, slug);
  const brand = "YoussefYouyou";
  return <Frame locale={locale}>
    <article className={`yy-container ${styles.guide}`}>
      <JsonLd data={[
        {
          "@context": "https://schema.org", "@type": "Article", "@id": url + "#article",
          headline: text.title, description: text.description, datePublished: guideDate,
          author: { "@type": "Person", "@id": siteUrl + "/#person", name: "Youssef Youyou", url: siteUrl + about },
          publisher: { "@id": siteUrl + "/#business" }, inLanguage: locale, mainEntityOfPage: url,
          citation: [siteUrl + projectPath, ...(reference ? [reference.url] : [])],
          image: siteUrl + "/opengraph-image",
        },
        {
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { name: brand, item: siteUrl + localePath(locale) },
            { name: copy[locale].nav[6], item: siteUrl + blog },
            { name: text.title, item: url },
          ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
        },
      ]}/>
      <header>
        <Link href={blog + "#guides"} className="yy-eyebrow">{category}</Link>
        <h1>{text.title}</h1>
        <p><Link href={about}>Youssef Youyou</Link> · <time dateTime={guideDate}>
          {new Intl.DateTimeFormat(locale, {dateStyle:"long", timeZone:"UTC"}).format(new Date(guideDate))}
        </time></p>
        <p className={styles.answer}>{text.answer}</p>
      </header>
      {text.sections.map(({heading, body}) => <section key={heading}>
        <h2>{heading}</h2><p>{body}</p>
      </section>)}
      <section className={styles.evidence}>
        <h2>{example} · <Link href={projectPath}><bdi>{projects[project]}</bdi></Link></h2>
        <p>{text.evidence}</p>
      </section>
      {reference && <p>{reading} · <a href={reference.url} lang="en"><bdi>{reference.title}</bdi></a></p>}
      <div className={styles.links}>
        <Link href={localePath(locale, "/services/" + service)}>{offering.title[localeIndex(locale)]}</Link>
        <Link href={localePath(locale, "/pricing")}>{prices}</Link>
        <Link href={inquiryPath(locale, offering.type)} className="yy-button">{text.cta}</Link>
        <LazyChat guideLabel={["Ask the AI assistant", "Poser une question à l’assistant IA", "اسأل مساعد الذكاء الاصطناعي"][localeIndex(locale)]}/>
      </div>
    </article>
  </Frame>;
}
