import Link from "next/link";
import { Frame, ProjectCTA } from "./Frame";
import { ProductGallery } from "./ProductGallery";
import { Locale, localePath } from "@/lib/consultancy";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteUrl } from "@/lib/site";

const text = {
  en: {
    title: "One workspace for connected business operations.", label: "ERPlus · Founder-built product", status: "Public product website · authenticated ERP workspace",
    intro: "A Laravel API and React ERP connecting people, stock, financial documents and project work. The Next.js marketing site introduces the product separately at erplus.ma.",
    problem: "When employee records, stock lists, quotations and tasks live in separate files, the team spends time reconstructing context. ERPlus brings those records into company-scoped modules with shared navigation and permissions.",
    problemTitle: "The business problem", roleTitle: "My contribution", role: "Full-stack product engineering: Laravel API and data models, React/Vite workspace, company-scoped workflows, permissions, product integration and deployment work. The public marketing layer uses Next.js.",
    modulesTitle: "Four connected working areas", modules: [
      ["People & HR", "Employee records, contracts, attendance, leave and payroll periods sit within the company context. Demo payroll is an uncalculated draft; these captures do not prove payroll accuracy."],
      ["Inventory", "Products and variants connect to warehouses, suppliers, quantities and stock movements. The seeded examples include opening-stock receipts and fictional SKUs."],
      ["Financial documents", "Customers connect to quotations, invoices and document line items. The screenshots show unpaid sample records, rather than customer revenue or completed payment flows."],
      ["Collaboration", "Projects, membership and assigned tasks connect operational work. The demo contains a fictional launch project; it is not evidence of customer adoption."],
    ],
    architectureTitle: "How the system fits together", layers: ["Next.js marketing · public content and product discovery", "React / Vite workspace · authenticated module interfaces", "Laravel API · validation, authorization and business rules", "MySQL · company-scoped operational records"],
    choicesTitle: "Engineering decisions", choices: ["Separate the marketing site from the ERP workspace so public discovery and authenticated operations can evolve independently.", "Carry company context through models and protected routes; a screenshot alone cannot establish tenant isolation, so authorization still needs regression testing.", "Keep permissions and plan access explicit. The reviewed API exposes permitted modules and gates assistant operations; external AI quality and provider availability remain separate operational concerns.", "Preserve document and stock relationships rather than treating each screen as an unrelated CRUD list."],
    evidenceTitle: "Explore the actual interface", evidence: "These are existing captures from an isolated demonstration database, dated 20 November 2026. The source commit and file hashes are recorded in the media evidence. All people, businesses and operational values shown are fictional. The gallery demonstrates read-only screens, not completion of every workflow.",
    outcomeTitle: "What the evidence establishes", outcome: "Implemented module interfaces, API routes and connected demo records establish the product structure. No active customer count, time saving, revenue uplift or independent security certification is claimed. ERPlus has a public product website; the workspace requires authentication.",
    nextTitle: "Next validation priorities", next: "Continue company-isolation and permission regression tests, payroll rule verification, billing lifecycle tests and monitored rollout checks before making stronger operational claims.",
    visit: "Visit erplus.ma", related: "Build a business system around your workflow", back: "All case studies",
  },
  fr: {
    title: "Un espace pour relier les opérations de l’entreprise.", label: "ERPlus · Produit personnel", status: "Site produit public · ERP avec authentification",
    intro: "Une API Laravel et un ERP React reliant équipe, stock, documents financiers et projets. Le site marketing Next.js présente séparément le produit sur erplus.ma.",
    problemTitle: "Le besoin métier", problem: "Lorsque dossiers salariés, stocks, devis et tâches sont dispersés, l’équipe doit reconstituer le contexte. ERPlus regroupe ces données dans des modules rattachés à l’entreprise, avec navigation et permissions communes.",
    roleTitle: "Ma contribution", role: "Développement produit complet : API et modèles Laravel, espace React/Vite, processus par entreprise, permissions, intégrations et déploiement. Le site marketing public utilise Next.js.",
    modulesTitle: "Quatre domaines reliés", modules: [
      ["Équipe & RH", "Dossiers salariés, contrats, présence, congés et périodes de paie restent liés à l’entreprise. La paie de démonstration est un brouillon non calculé ; ces captures ne prouvent pas l’exactitude des calculs."],
      ["Stock", "Produits et variantes sont reliés aux entrepôts, fournisseurs, quantités et mouvements. Les exemples comprennent des réceptions initiales et des références fictives."],
      ["Documents financiers", "Les clients sont reliés aux devis, factures et lignes de documents. Les captures montrent des exemples impayés, sans prouver un chiffre d’affaires ou un paiement effectué."],
      ["Collaboration", "Projets, membres et tâches relient le travail opérationnel. Le projet de lancement fictif ne constitue pas une preuve d’adoption client."],
    ],
    architectureTitle: "Architecture du système", layers: ["Marketing Next.js · contenu public et découverte", "Espace React / Vite · interfaces des modules authentifiés", "API Laravel · validation, autorisation et règles métier", "MySQL · données opérationnelles par entreprise"],
    choicesTitle: "Choix techniques", choices: ["Séparer marketing et ERP pour faire évoluer la découverte publique et les opérations authentifiées indépendamment.", "Conserver le contexte entreprise dans les modèles et routes protégées. Une capture ne prouve pas l’isolation : les autorisations nécessitent des tests de régression.", "Rendre explicites permissions et accès par formule. L’API inspectée expose les modules autorisés et contrôle l’assistant ; qualité IA et disponibilité du fournisseur restent des sujets opérationnels distincts.", "Préserver les relations entre documents et stocks plutôt que créer des listes CRUD indépendantes."],
    evidenceTitle: "Explorer l’interface réelle", evidence: "Captures existantes du 20 novembre 2026, réalisées avec une base de démonstration isolée. Le commit source et les empreintes des fichiers sont consignés. Personnes, entreprises et valeurs sont fictives. La galerie montre des écrans en lecture, sans démontrer chaque processus de bout en bout.",
    outcomeTitle: "Ce que les preuves établissent", outcome: "Interfaces implémentées, routes API et données de démonstration liées établissent la structure du produit. Aucun nombre de clients actifs, gain de temps, hausse de revenus ou certification indépendante n’est revendiqué. Le site produit est public ; l’ERP demande une authentification.",
    nextTitle: "Prochaines validations", next: "Poursuivre les tests d’isolation et de permissions, la vérification des règles de paie, les tests du cycle de facturation et le suivi du déploiement avant toute affirmation opérationnelle plus forte.",
    visit: "Visiter erplus.ma", related: "Construire un outil métier adapté à vos processus", back: "Toutes les études de cas",
  },
  ar: {
    title: "مساحة واحدة تربط عمليات الشركة.", label: "ERPlus · منتج شخصي", status: "موقع منتج عام · نظام ERP يتطلب تسجيل الدخول",
    intro: "واجهة API بـ Laravel ونظام ERP بـ React يربطان الموظفين والمخزون والمستندات المالية والمشاريع. يقدم موقع تسويقي منفصل بـ Next.js المنتج على erplus.ma.",
    problemTitle: "المشكلة العملية", problem: "عندما تتوزع سجلات الموظفين والمخزون وعروض الأسعار والمهام على ملفات متفرقة، يضيع الوقت في جمع السياق. يجمع ERPlus هذه السجلات ضمن وحدات مرتبطة بالشركة مع تنقل وصلاحيات مشتركة.",
    roleTitle: "مساهمتي", role: "هندسة المنتج كاملة: API ونماذج Laravel، ومساحة React/Vite، وإجراءات مرتبطة بالشركة، وصلاحيات وتكاملات ونشر. تستخدم الطبقة التسويقية العامة Next.js.",
    modulesTitle: "أربعة مجالات مترابطة", modules: [
      ["الفريق والموارد البشرية", "سجلات الموظفين والعقود والحضور والإجازات وفترات الرواتب ضمن الشركة. الرواتب التجريبية مسودة غير محسوبة؛ لا تثبت اللقطات صحة الحسابات."],
      ["المخزون", "ترتبط المنتجات والنسخ بالمستودعات والموردين والكميات وحركات المخزون. تتضمن الأمثلة إيصالات مخزون افتتاحي ومراجع خيالية."],
      ["المستندات المالية", "يرتبط العملاء بعروض الأسعار والفواتير وبنود المستندات. تظهر اللقطات سجلات تجريبية غير مدفوعة، وليست إيرادات عملاء أو مدفوعات مكتملة."],
      ["التعاون", "تربط المشاريع والعضوية والمهام العمل اليومي. مشروع الإطلاق الخيالي لا يثبت اعتماد عملاء حقيقيين للمنتج."],
    ],
    architectureTitle: "تركيب النظام", layers: ["تسويق Next.js · محتوى عام واكتشاف المنتج", "مساحة React / Vite · واجهات وحدات تتطلب الدخول", "API Laravel · تحقق وصلاحيات وقواعد العمل", "MySQL · سجلات تشغيلية مرتبطة بالشركة"],
    choicesTitle: "قرارات هندسية", choices: ["فصل الموقع التسويقي عن ERP لتطوير الاكتشاف العام والعمليات المحمية بشكل مستقل.", "تمرير سياق الشركة عبر النماذج والمسارات المحمية. اللقطات لا تثبت العزل وحدها؛ تتطلب الصلاحيات اختبارات مستمرة.", "توضيح الصلاحيات والوحدات المتاحة حسب الخطة. تعرض API التي تمت مراجعتها الوحدات المسموحة وتضبط المساعد؛ تبقى جودة الذكاء الاصطناعي وتوفر المزود مسائل تشغيلية منفصلة.", "الحفاظ على العلاقات بين المستندات والمخزون بدل إنشاء قوائم مستقلة غير مترابطة."],
    evidenceTitle: "استكشف الواجهة الفعلية", evidence: "لقطات موجودة بتاريخ 20 نوفمبر 2026 من قاعدة تجريبية معزولة. تم تسجيل نسخة المصدر وبصمات الملفات. جميع الأشخاص والشركات والقيم خيالية. يعرض المعرض شاشات للقراءة ولا يثبت اكتمال كل إجراء من البداية للنهاية.",
    outcomeTitle: "ما الذي تثبته الأدلة؟", outcome: "تثبت الواجهات المنفذة ومسارات API والسجلات التجريبية المترابطة بنية المنتج. لا ادعاء بعدد عملاء نشطين أو وقت موفر أو زيادة إيرادات أو شهادة أمنية مستقلة. موقع المنتج عام ومساحة ERP تتطلب تسجيل الدخول.",
    nextTitle: "أولويات التحقق التالية", next: "مواصلة اختبارات عزل الشركات والصلاحيات وقواعد الرواتب ودورة الفوترة ومراقبة الإطلاق قبل تقديم ادعاءات تشغيلية أقوى.",
    visit: "زيارة erplus.ma", related: "بناء نظام أعمال يناسب إجراءاتك", back: "جميع دراسات الحالة",
  },
};

export function ErplusCaseStudy({ locale = "en" }: { locale?: Locale }) {
  const t = text[locale];
  return <Frame locale={locale}><article className="yy-container yy-case-study">
    <JsonLd data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${siteUrl}${localePath(locale,"/")}`},{"@type":"ListItem",position:2,name:t.back,item:`${siteUrl}${localePath(locale,"/projects")}`},{"@type":"ListItem",position:3,name:"ERPlus",item:`${siteUrl}${localePath(locale,"/projects/erplus")}`}]}}/>
    <header className="yy-page-header"><Link className="yy-text-link" href={localePath(locale,"/projects")}>{t.back}</Link><p className="yy-eyebrow">{t.label}</p><h1>{t.title}</h1><p>{t.intro}</p><p className="yy-status">{t.status}</p><a className="yy-button" href="https://erplus.ma/">{t.visit}</a></header>
    <div className="yy-two-columns"><section className="yy-panel"><h2>{t.problemTitle}</h2><p>{t.problem}</p></section><section className="yy-panel"><h2>{t.roleTitle}</h2><p>{t.role}</p><p>Laravel · React · Vite · MySQL · Next.js</p></section></div>
    <section className="yy-section"><h2>{t.evidenceTitle}</h2><p>{t.evidence}</p><ProductGallery locale={locale}/></section>
    <section><h2>{t.modulesTitle}</h2><div className="yy-two-columns">{t.modules.map(([title, description]) => <section className="yy-panel" key={title}><h3>{title}</h3><p>{description}</p></section>)}</div></section>
    <section className="yy-section"><h2>{t.architectureTitle}</h2><ol className="yy-architecture">{t.layers.map(layer => <li key={layer}>{layer}</li>)}</ol><h3>{t.choicesTitle}</h3><ul className="yy-list">{t.choices.map(choice => <li key={choice}>{choice}</li>)}</ul></section>
    <section className="yy-two-columns"><div className="yy-panel"><h2>{t.outcomeTitle}</h2><p>{t.outcome}</p></div><div className="yy-panel"><h2>{t.nextTitle}</h2><p>{t.next}</p><Link className="yy-text-link" href={localePath(locale,"/start-project?service=Internal%20tool")}>{t.related}</Link></div></section>
  </article><ProjectCTA locale={locale}/></Frame>;
}
