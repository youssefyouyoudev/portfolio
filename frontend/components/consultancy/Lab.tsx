"use client";
import { useState, useEffect } from "react";
import {
  Inbox,
  ScanText,
  BrainCircuit,
  Database,
  Bell,
  ChartColumn,
  Play,
  RotateCcw,
} from "lucide-react";
import type { Locale } from "@/lib/consultancy";
const content = {
  en: [
    "Engineering Lab",
    "Follow a request for inventory software from inbox to dashboard. This simulation runs locally with sample data. No messages are sent.",
    "Run demo",
    "Reset",
    "Inquiry received",
    "Stock tracking · 2 stores",
    "AI simulation · ERP",
    "Demo CRM · #001",
    "Team alert prepared",
    "Dashboard · 1 new inquiry",
  ],
  fr: [
    "Laboratoire d’ingénierie",
    "Suivez une demande de logiciel de stock jusqu’au tableau de bord. Simulation locale avec données fictives, sans envoi de message.",
    "Simuler",
    "Réinitialiser",
    "Demande reçue",
    "Stocks · 2 magasins",
    "IA simulée · ERP",
    "CRM fictif · #001",
    "Alerte préparée",
    "Tableau · 1 demande",
  ],
  ar: [
    "مختبر الهندسة",
    "تتبّع طلب برنامج للمخزون من البريد إلى لوحة التحكم. محاكاة محلية ببيانات تجريبية دون إرسال أي رسائل.",
    "شغّل العرض",
    "إعادة الضبط",
    "وصول الطلب",
    "المخزون · متجران",
    "تصنيف ذكي تجريبي · ERP",
    "سجل تجريبي رقم 001",
    "تجهيز التنبيه",
    "اللوحة · طلب جديد",
  ],
};
export function Lab({ locale }: { locale: Locale }) {
  const [title, desc, start, reset, ...steps] = content[locale];
  const [count, set] = useState(0);
  useEffect(() => {
    if (!count || count >= 6) return;
    const timer = setTimeout(() => set(count + 1), 1000);
    return () => clearTimeout(timer);
  }, [count]);
  return (
    <section className="lab yy-container">
      <div>
        <h2>{title}</h2>
        <p>{desc}</p>
        <button
          type="button"
          className="yy-button"
          onClick={() => set(count ? 0 : 1)}
        >
          {count ? <RotateCcw size={16} /> : <Play size={16} />}
          {count ? reset : start}
        </button>
        <output>
          {count} / 6 · {steps[count - 1] ?? title}
        </output>
      </div>
      <ol>
        {steps.map((step, i) => {
          const Icon = [
            Inbox,
            ScanText,
            BrainCircuit,
            Database,
            Bell,
            ChartColumn,
          ][i];
          return (
            <li
              key={step}
              data-done={count > i}
              aria-current={count === i + 1 ? "step" : undefined}
            >
              <Icon />
              {step}
              <span aria-hidden>{count > i ? "✓" : "0" + (i + 1)}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
