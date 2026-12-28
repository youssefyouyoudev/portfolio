import Link from "next/link";
import servicePackages from "@/content/service-packages.json";
import { ContactChannels } from "./ContactChannels";
import { Frame } from "./Frame";
import { ContactForm } from "@/components/contact-form";
import {
  commercialServices,
  copy,
  Locale,
  localeIndex,
  localePath,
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
                  : path === "contact" ? tr(["Choose a contact route","Choisir un moyen de contact","اختر وسيلة التواصل"])
                  : path === "start-project" ? tr(["What to put in your brief","Préparer votre brief","ماذا تكتب في طلب المشروع؟"])
                  : t.strap}
              </h2>
              {path === "for-agencies" && (
                <p>{commercialServices[5].deliverables[i]}</p>
              )}
              {path === "contact" ? (
                <>
                  <p>{tr(["For a question about an existing project, use its name and the last agreed milestone. For a partnership, tell me which part of delivery you want to delegate.", "Pour un suivi, indiquez le nom du projet et la dernière étape convenue. Pour un partenariat, précisez la partie de la réalisation que vous souhaitez déléguer.", "لمتابعة مشروع قائم، اذكر اسمه وآخر مرحلة متفق عليها. وللشراكة، حدّد الجزء الذي ترغب في إسناده إليّ."])}</p>
                  <ul className="yy-list">
                    {[
                      ["/start-project",tr(["Send a new project brief","Décrire un nouveau projet","تقديم مشروع جديد"])],
                      ["/for-agencies",tr(["Agency partnerships","Partenariats avec les agences","شراكات الوكالات"])],
                      ["/free-website-audit",tr(["Request a website review","Demander une revue de site","طلب مراجعة موقع"])],
                      ["/faq",tr(["Common questions","Questions fréquentes","الأسئلة الشائعة"])],
                    ].map(([href,label]) => <li key={href}><Link className="yy-text-link" href={localePath(locale,href)}>{label}</Link></li>)}
                  </ul>
                </>
              ) : path === "start-project" ? (
                <>
                  <ol className="yy-list">
                    <li>{tr(["Describe one task from start to finish. Where do people wait or retype information?", "Décrivez une tâche de bout en bout. Où attend-on une réponse ou ressaisit-on des données ?", "صف مهمة من البداية إلى النهاية. أين يتوقف العمل أو تتكرر كتابة البيانات؟"])}</li>
                    <li>{tr(["List the systems to keep and the team responsible for approving changes.", "Indiquez les outils à conserver et l’équipe qui validera les changements.", "اذكر الأدوات التي تريد الاحتفاظ بها والفريق الذي سيعتمد التغييرات."])}</li>
                    <li>{tr(["Define one result you could check at the first demo, your budget range and any fixed deadline.", "Précisez un résultat à vérifier dès la première démo, une fourchette budgétaire et les dates impératives.", "حدّد نتيجة قابلة للتحقق في العرض الأول، ونطاق الميزانية وأي موعد ملزم."])}</li>
                  </ol>
                  <p>{[
                    ["/how-we-work",tr(["Delivery stages","Étapes de réalisation","مراحل التنفيذ"])],
                    ["/morocco",tr(["Projects in Morocco","Projets au Maroc","مشاريع بالمغرب"])],
                    ["/international",tr(["International delivery","Projets internationaux","مشاريع دولية"])],
                    ["/contact",tr(["General inquiries","Autres demandes","استفسارات عامة"])],
                  ].map(([href,label],index) => <span key={href}>{index > 0 && " · "}<Link className="yy-text-link" href={localePath(locale,href)}>{label}</Link></span>)}</p>
                </>
              ) : <ul className="yy-list">
                {t.trust.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>}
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
