import Link from "next/link";
import { ArrowUpRight, MapPin, Globe2, Mouse } from "lucide-react";
import { localePath, type Locale } from "@/lib/consultancy";
import { Sculpture } from "./Sculpture";
const messages = {
  en: [
    "Independent Software & AI Consultant",
    "Complex problems.",
    "Exceptional software.",
    "I design, engineer and automate digital systems that transform how businesses operate.",
    "Explore my work",
    "Start a project",
    "Based in Morocco",
    "Working worldwide",
    "Scroll to explore",
  ],
  fr: [
    "Consultant indépendant en logiciel et IA",
    "Problèmes complexes.",
    "Logiciels d’exception.",
    "Je conçois, développe et automatise des systèmes numériques qui transforment le fonctionnement des entreprises.",
    "Voir mes projets",
    "Lancer un projet",
    "Basé au Maroc",
    "Disponible à l’international",
    "Découvrir la suite",
  ],
  ar: [
    "مستشار مستقل في البرمجيات والذكاء الاصطناعي",
    "تحديات معقّدة.",
    "برمجيات استثنائية.",
    "أصمّم وأطوّر أنظمة رقمية وأؤتمت العمليات لتغيير طريقة عمل الشركات.",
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
              href={localePath(locale, "/start-project")}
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
