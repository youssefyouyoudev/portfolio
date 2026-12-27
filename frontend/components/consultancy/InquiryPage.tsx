import servicePackages from "@/content/service-packages.json";
import { ContactChannels } from "./ContactChannels";
import { Frame } from "./Frame";
import { ContactForm } from "@/components/contact-form";
import {
  commercialServices,
  copy,
  Locale,
  localeIndex,
} from "@/lib/consultancy";
import { localized, titleFor } from "./commerceMetadata";
export { commerceMetadata } from "./commerceMetadata";

export const inquiryPaths = [
  "contact",
  "start-project",
  "free-website-audit",
  "for-agencies",
];

export function InquiryPage({
  path,
  locale = "en",
  service: requestedService = "",
}: {
  path: string;
  locale?: Locale;
  service?: string;
}) {
  const t = copy[locale],
    i = localeIndex(locale),
    tr = (text: readonly string[]) => localized(locale, text);
  return (
    <Frame locale={locale}>
      <div className="yy-container">
        <header className="yy-page-header">
          <p className="yy-eyebrow">YoussefYouyou · {t.strap}</p>
          <h1>{titleFor(path, locale)}</h1>
          <p>
            {path === "contact" ? t.contactText : path === "start-project" ? tr(["Tell me who will use it and what takes too long today. I’ll review your brief and reply with questions or a proposed scope. Leave passwords and customer data out.","Indiquez les utilisateurs et la tâche qui prend trop de temps. Je vous répondrai avec des questions ou un périmètre proposé. Évitez les mots de passe et données clients.","اذكر المستخدمين والمهمة التي تستغرق وقتًا طويلًا. سأراجع الطلب وأرد بأسئلة أو نطاق مقترح. تجنب كلمات المرور وبيانات العملاء."]) : null}
          </p>
        </header>
        <div className="yy-content">
          <div className="yy-two-columns inquiry-layout">
            <section>
              <h2>
                {path === "for-agencies"
                  ? commercialServices[5].title[i]
                  : t.strap}
              </h2>
              {path === "for-agencies" && (
                <p>{commercialServices[5].deliverables[i]}</p>
              )}
              <ul className="yy-list">
                {t.trust.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p>
                {tr([
                  "You can also email me directly:",
                  "Vous pouvez aussi m’écrire directement :",
                  "يمكنك أيضًا مراسلتي مباشرة:",
                ])}
              </p>
              <ContactChannels locale={locale} />
              {path === "free-website-audit" && (
                <p>
                  {tr([
                    "This is a limited human review of usability, messaging, contact experience and basic SEO. No automated scanning, security testing or fabricated findings.",
                    "Il s’agit d’une revue humaine limitée de l’ergonomie, du message, du contact et des bases SEO. Aucun scan automatique ni test de sécurité.",
                    "هذه مراجعة بشرية محدودة للاستخدام والرسالة والتواصل وأساسيات البحث. لا فحص آليًا أو اختبارًا أمنيًا.",
                  ])}
                </p>
              )}
            </section>
            <ContactForm
              readServiceQuery={path === "start-project" && !requestedService}
              packageOptions={servicePackages.packages.map((p) => ({
                id: p.id,
                name: p.locales[locale].name,
              }))}
              locale={locale}
              service={requestedService}
              kind={
                path === "free-website-audit"
                  ? "audit"
                  : path === "for-agencies"
                    ? "agency"
                    : requestedService === "Automation"
                      ? "automation"
                      : "project"
              }
            />
          </div>
        </div>
      </div>
    </Frame>
  );
}
