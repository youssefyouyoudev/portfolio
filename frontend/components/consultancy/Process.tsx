import { Search, Layers, PenLine, Code2, Check, Rocket } from "lucide-react";
import type { Locale } from "@/lib/consultancy";
const stages = {
  en: [
    ["Discover", "Identify the bottleneck in your current workflow."],
    ["Plan", "Agree on scope, cost and milestones."],
    ["Design", "Test the key screens with the people using them."],
    ["Build", "Connect the interface, data and services."],
    ["Validate", "Check permissions, edge cases and performance."],
    ["Deliver", "Launch, document and support the handover."],
  ],
  fr: [
    ["Découvrir", "Repérer les blocages du quotidien."],
    ["Planifier", "Fixer le périmètre, le coût et les étapes."],
    ["Concevoir", "Tester les écrans avec les utilisateurs."],
    ["Développer", "Relier interfaces, données et services."],
    ["Valider", "Vérifier les accès, les exceptions et la vitesse."],
    ["Livrer", "Déployer, documenter et accompagner la prise en main."],
  ],
  ar: [
    ["الاكتشاف", "نحدّد ما يعيق سير العمل."],
    ["التخطيط", "نتفق على النطاق والتكلفة والمواعيد."],
    ["التصميم", "نختبر الشاشات مع المستخدمين."],
    ["التطوير", "نربط الواجهات بالبيانات والخدمات."],
    ["التحقق", "نفحص الصلاحيات والحالات الخاصة والأداء."],
    ["التسليم", "نطلق النظام ونوثّقه وندعم استخدامه."],
  ],
};
export function Process({ locale }: { locale: Locale }) {
  return (
    <ol className="journey">
      {stages[locale].map(([title, text], i) => {
        const Icon = [Search, Layers, PenLine, Code2, Check, Rocket][i];
        return (
          <li key={title}>
            <Icon strokeWidth={1.5} />
            <small>0{i + 1}</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        );
      })}
    </ol>
  );
}
