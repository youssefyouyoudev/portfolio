import { Locale, localeIndex } from "@/lib/consultancy";
import { professionalContact } from "@/lib/professional-contact";
import { measurementEnabled } from "@/lib/measurement-policy";
import { ContactChannels } from "./ContactChannels";

const privacy = [
  ["What happens to your inquiry", "Le traitement de votre demande", "كيف نعالج طلبك"],
  ["Youssef Youyou, an independent consultant in Nador, Morocco, reviews the information you submit. Required fields are marked *. Without them I cannot process the form. The project brief, contact details, language, service, any optional details and acknowledgement time are stored in a restricted CRM to answer your request and manage follow-up. A review request does not trigger a scan of your website.",
  "Je suis Youssef Youyou, consultant indépendant à Nador, au Maroc. Les champs marqués * sont nécessaires pour traiter votre demande. Le descriptif du projet, vos coordonnées, la langue, la prestation, les détails facultatifs et l’heure de votre accord sont conservés dans un outil de suivi à accès restreint pour vous répondre. La demande de revue ne déclenche aucune analyse automatique de votre site.",
  "أنا يوسف يويو، مستشار مستقل في الناظور بالمغرب. الحقول التي تحمل علامة * ضرورية لمعالجة الطلب. أحفظ وصف المشروع وبيانات التواصل واللغة والخدمة والتفاصيل الاختيارية ووقت موافقتك في نظام محدود الصلاحيات للرد عليك ومتابعة طلبك. لا نُجري فحصًا آليًا للموقع عند طلب المراجعة."],
  ["Messages and third parties", "Messages et prestataires", "الرسائل ومقدمو الخدمات"],
  ["Mail uses Stalwart and the Brevo relay. Brevo handles recipients and message content and may measure opens and link clicks separately from website analytics. If you use the assistant, the server stores messages, session information, IP address and browser details. OpenAI may process messages when enabled. Avoid credentials and sensitive information. Choosing WhatsApp or a social link opens another provider’s service.",
  "La messagerie utilise Stalwart et le relais Brevo. Brevo traite les destinataires et le contenu et peut mesurer les ouvertures et les clics indépendamment des statistiques du site. Si vous utilisez l’assistant, le serveur conserve les messages, la session, l’adresse IP et les informations du navigateur. OpenAI peut traiter les messages si ce service est actif. Évitez les identifiants et les données sensibles. Les liens sociaux et WhatsApp ouvrent des services tiers.",
  "تستخدم المراسلات Stalwart وBrevo. يعالج Brevo عناوين المستلمين ومحتوى الرسائل وقد يقيس فتحها والنقر على الروابط بشكل مستقل عن تحليلات الموقع. عند استخدام المساعد يحفظ الخادم الرسائل ومعلومات الجلسة وعنوان الإنترنت وتفاصيل المتصفح. قد تعالج OpenAI الرسائل عند تفعيلها. تجنّب كلمات المرور والبيانات الحساسة. تفتح روابط واتساب والشبكات الاجتماعية خدمات جهات أخرى."],
  ["Publication and your rights", "Publication et droits", "النشر وحقوقك"],
  ["Testimonials require separate permission for approved text and images. Consent evidence remains private. Hosting, Cloudflare, messaging and analytics providers may process information outside Morocco. Operational logs and backups may retain copies. For retention details, access, correction, objection, withdrawal or deletion requests, contact me at",
  "Les témoignages et leurs images nécessitent des autorisations distinctes. Les justificatifs restent privés. L’hébergement, Cloudflare, la messagerie et les prestataires de mesure peuvent traiter des données hors du Maroc. Les journaux techniques et les sauvegardes peuvent contenir des copies. Pour les durées de conservation ou pour demander accès, rectification, opposition, retrait ou suppression, écrivez-moi à",
  "يتطلب نشر الشهادات وصورها إذنًا منفصلًا وتبقى وثائق الموافقة خاصة. قد يعالج مقدمو الاستضافة وCloudflare والبريد والتحليلات بيانات خارج المغرب. قد تحتفظ السجلات التقنية والنسخ الاحتياطية بنسخ منها. للاستفسار عن مدة الاحتفاظ أو لطلب الاطلاع أو التصحيح أو الاعتراض أو سحب الموافقة أو الحذف راسلني على"],
];

const storage = [
  ["Storage and cookies", "Stockage et cookies", "التخزين وملفات تعريف الارتباط"],
  ["Your browser remembers your theme and currency locally until changed or cleared. Opening the assistant can save its session ID locally and up to 30 messages for this tab. The administrator area uses separate sign-in storage and session cookies. Cloudflare may use security cookies and process technical requests to protect the site.",
  "Votre navigateur mémorise le thème et la devise jusqu’à modification ou effacement. L’assistant peut enregistrer un identifiant local et jusqu’à 30 messages dans cet onglet. L’administration utilise un stockage d’authentification distinct et des cookies de session. Cloudflare peut utiliser des cookies de sécurité et traiter des requêtes techniques pour protéger le site.",
  "يتذكر المتصفح المظهر والعملة محليًا إلى أن تعدّلها أو تمسحها. قد يحفظ المساعد معرّف الجلسة محليًا وآخر 30 رسالة في علامة التبويب. تستخدم الإدارة تخزينًا خاصًا بالمصادقة وملفات الجلسة. قد تستخدم Cloudflare ملفات حماية وتعالج طلبات تقنية لتأمين الموقع."],
  ["Optional measurement", "Mesure facultative", "القياس الاختياري"],
  ["Your choice lasts up to 150 days. If you accept, Google Analytics may use first-party cookies to count page views and actions. Measurement events exclude form text and contact details. This tab also keeps the first and latest campaign or referral for the session. When you submit an inquiry, filtered source labels and landing paths can be saved with it. Declining keeps the forms available. Change your choice in the footer at any time. Withdrawal stops future optional measurement and clears this tab’s attribution. It does not delete previously submitted records.",
  "Votre choix est valable 150 jours maximum. Avec votre accord, Google Analytics peut utiliser des cookies du site pour compter les pages vues et les actions. Les événements excluent le texte des formulaires et les coordonnées. Cet onglet conserve la première et la dernière provenance pendant la session. À l’envoi, les libellés filtrés et les pages d’entrée peuvent accompagner la demande. Le refus laisse les formulaires accessibles. Modifiez votre choix en bas de page à tout moment. Le retrait arrête la mesure facultative et efface l’attribution de cet onglet sans supprimer les demandes déjà envoyées.",
  "يسري اختيارك لمدة تصل إلى 150 يومًا. بموافقتك قد تستخدم Google Analytics ملفات ارتباط خاصة بالموقع لعدّ المشاهدات والتفاعلات. لا تشمل أحداث القياس نصوص النماذج وبيانات الاتصال. تحفظ علامة التبويب أول وآخر مصدر للإحالة أو الحملة طوال الجلسة. قد يُحفظ المصدر المنقح ومسار الوصول مع طلبك عند إرساله. تظل النماذج متاحة عند الرفض. يمكنك تعديل الاختيار أسفل الصفحة في أي وقت. يوقف السحب القياس الاختياري ويمسح معلومات المصدر من علامة التبويب دون حذف الطلبات السابقة."],
];

export function PrivacyNotice({locale,cookies}:{locale: Locale;cookies:boolean}) {
  const i=localeIndex(locale);
  return <section className="yy-panel">
    {!cookies && <><h2>{privacy[0][i]}</h2><p>{privacy[1][i]}</p>
      <h3>{privacy[2][i]}</h3><p>{privacy[3][i]}</p>
      <h3>{privacy[4][i]}</h3><p>{privacy[5][i]} <a className="yy-text-link" href={"mailto:"+professionalContact.email}>{professionalContact.email}</a>.</p></>}
    <h2>{storage[0][i]}</h2><p>{storage[1][i]}</p>
    <h3>{storage[2][i]}</h3><p>{measurementEnabled ? storage[3][i] : [
      "Optional website analytics and campaign attribution are currently disabled. No analytics consent is needed to submit an inquiry.",
      "Les statistiques facultatives et l’attribution des campagnes sont désactivées. Vous pouvez envoyer une demande sans autoriser ces mesures.",
      "التحليلات الاختيارية وتتبع مصادر الحملات معطّلان حاليًا. يمكنك إرسال طلب دون الموافقة على التحليلات.",
    ][i]}</p>
    <ContactChannels locale={locale}/>
  </section>;
}
