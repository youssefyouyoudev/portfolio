import Link from "next/link";
import { ArrowUpRight, MapPin, Globe2, Mouse } from "lucide-react";
import { localePath, type Locale } from "@/lib/consultancy";
import { Sculpture } from "./Sculpture";
const messages = {
  en: [
    "Independent Software & AI Consultant",
    "Custom software.",
    "Less manual work.",
    "I’m Youssef Youyou. I work directly with SMEs, startups and agencies to replace spreadsheet handoffs with web apps, SaaS and automation.",
    "Explore my work",
    "Start a project",
    "Based in Morocco",
    "Working worldwide",
    "Scroll to explore",
  ],
  fr: [
    "Consultant indépendant en logiciel et IA",
    "Logiciels sur mesure.",
    "Moins de ressaisie.",
    "Je suis Youssef Youyou. J’accompagne PME, startups et agences pour remplacer les échanges de fichiers par des applications web, du SaaS et des automatisations.",
    "Voir mes projets",
    "Lancer un projet",
    "Basé au Maroc",
    "Disponible à l’international",
    "Découvrir la suite",
  ],
  ar: [
    "مستشار مستقل في البرمجيات والذكاء الاصطناعي",
    "برمجيات مخصصة.",
    "عمل يدوي أقل.",
    "أنا يوسف يويو. أعمل مباشرة مع المقاولات والوكالات والشركات الناشئة لتحويل تبادل الجداول والمهام المتكررة إلى تطبيقات ويب ومنصات مؤتمتة.",
    "استكشف أعمالي",
    "ابدأ مشروعًا",
    "مقيم في المغرب",
    "أعمل حول العالم",
    "اكتشف المزيد",
  ],
};
export function Hero({
  locale,
  featured = true,
}: {
  locale: Locale;
  featured?: boolean;
}) {
  const [label, first, second, intro, work, start, location, world, scroll] =
    messages[locale];
  return (
    <section className="signature">
      <link
        rel="preload"
        as="image"
        href="/brand/dark768.webp"
        media="(max-width:760px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/brand/dark1536.webp"
        media="(min-width:761px)"
        fetchPriority="high"
      />
      <div className="yy-container">
        <div className="signature-copy">
          <p>{label}</p>
          <h1>
            {first} <em>{second}</em>
          </h1>
          <p>{intro}</p>
          <div>
            <Link
              prefetch={false}
              className="yy-button"
              href={localePath(locale, "/projects")}
            >
              {work}
              <ArrowUpRight size={18} />
            </Link>
            <Link
              prefetch={false}
              className="yy-button yy-button-secondary"
              data-analytics-event="project_cta_click" href={localePath(locale, "/start-project")}
            >
              {start}
            </Link>
          </div>
          <ul>
            <li>
              <MapPin />
              {location}
            </li>
            <li>
              <Globe2 />
              {world}
            </li>
          </ul>
          <a className="discover" href={featured ? "#featured" : "#projects"}>
            <Mouse size={25} strokeWidth={1.25} />
            {scroll}
          </a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
