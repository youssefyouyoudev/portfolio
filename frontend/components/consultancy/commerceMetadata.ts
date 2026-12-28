import { commercialDescription } from "@/lib/commercial-metadata";
import type { Metadata } from "next";
import {
  commercialServices,
  copy,
  Locale,
  localeIndex,
  localePath,
} from "@/lib/consultancy";
import { siteUrl } from "@/lib/site";

export const localized = (locale: Locale, text: readonly string[]) =>
  text[localeIndex(locale)];
export const commercialPaths = [
  "services",
  "solutions",
  "projects",
  "pricing",
  "about",
  "blog",
  "contact",
  "start-project",
  "free-website-audit",
  "for-agencies",
  "morocco",
  "international",
  "how-we-work",
  "faq",
  "privacy-policy",
  "terms-and-conditions",
  "cookies",
  "project-estimate",
];
export function titleFor(path: string, locale: Locale) {
  if (path === "project-estimate")
    return localized(locale, [
      "Plan your project scope",
      "Préparez le périmètre de votre projet",
      "خطط لنطاق مشروعك",
    ]);
  if (path === "services/maintenance-support")
    return localized(locale, [
      "Application Maintenance & Support",
      "Maintenance & support applicatif",
      "صيانة التطبيقات والدعم",
    ]);
  const t = copy[locale],
    service = commercialServices.find((s) => path === `services/${s.slug}`);
  if (service) return service.title[localeIndex(locale)];
  const map: Record<string, readonly string[]> = {
    services: [t.nav[1]],
    solutions: [t.nav[2]],
    projects: [t.nav[3]],
    pricing: [t.nav[4]],
    about: [t.nav[5]],
    blog: [t.nav[6]],
    contact: [t.contactTitle],
    "start-project": [localized(locale, ["Request a software project quote","Demander un devis logiciel","اطلب عرض سعر لمشروعك البرمجي"])],
    "free-website-audit": [
      localized(locale, [
        "Free preliminary website review",
        "Revue préliminaire gratuite de votre site",
        "مراجعة أولية مجانية لموقعك",
      ]),
    ],
    "for-agencies": [localized(locale, ["Discuss an agency partnership","Proposer un partenariat entre agences","ناقش شراكة مع وكالتك"])],
    morocco: [
      localized(locale, [
        "Practical digital solutions for Moroccan businesses",
        "Des solutions numériques pour les entreprises marocaines",
        "حلول رقمية عملية للشركات المغربية",
      ]),
    ],
    international: [
      localized(locale, [
        "A direct software partner, wherever you work",
        "Un partenaire logiciel direct, où que vous soyez",
        "شريك برمجي مباشر أينما كنت",
      ]),
    ],
    "how-we-work": [t.processTitle],
    faq: [t.faqTitle],
    "privacy-policy": [t.privacy],
    "terms-and-conditions": [t.terms],
    cookies: [t.cookies],
  };
  return map[path]?.[0];
}
export function commerceMetadata(path: string, locale: Locale): Metadata {
  const title =
    path === "services" ? localized(locale, ["Software consultancy services", "Services de conseil logiciel", "خدمات الاستشارات البرمجية"])
      : path === "solutions" ? localized(locale, ["Business software solutions", "Solutions logicielles pour entreprises", "حلول برمجية للشركات"])
      : path === "projects/telenador"
      ? [
          "TeleNador editorial platform",
          "TeleNador : plateforme éditoriale",
          "TeleNador : منصة تحرير",
        ][localeIndex(locale)]
      : path === "projects/erplus"
        ? [
            "ERPlus ERP case study",
            "Étude de cas ERP ERPlus",
            "دراسة حالة ERP ERPlus",
          ][localeIndex(locale)]
        : (titleFor(path, locale) ?? "YoussefYouyou");
  const route = path ? `/${path}` : "",
    url = localePath(locale, route),
    description = path === "start-project" ? localized(locale, ["Describe your workflow, priorities and timeline for a scoped software quotation from Youssef Youyou.","Décrivez votre activité, vos priorités et vos délais pour un devis logiciel personnalisé de Youssef Youyou.","صف سير العمل والأولويات والجدول الزمني ليعدّ يوسف يويو عرض سعر يناسب مشروعك."]) : commercialDescription(path, locale);
  return {
    title: `${title} | YoussefYouyou`,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: localePath("en", route),
        fr: localePath("fr", route),
        ar: localePath("ar", route),
        "x-default": localePath("en", route),
      },
    },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: `${siteUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "YoussefYouyou software consultancy",
        },
      ],
      locale: locale === "ar" ? "ar_MA" : locale === "fr" ? "fr_MA" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/opengraph-image`],
    },
    ...(["terms-and-conditions"].includes(path)
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}
