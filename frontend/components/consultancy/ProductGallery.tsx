"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Locale, localeIndex } from "@/lib/consultancy";

const erplusViews = [
  ["dashboard-light", "Workspace", "Espace de travail", "مساحة العمل"],
  ["hr-employees", "People", "Équipe", "الفريق"],
  ["inventory-products", "Inventory", "Stock", "المخزون"],
  ["financial-documents", "Finance", "Finance", "المالية"],
  ["collaboration-projects", "Projects", "Projets", "المشاريع"],
  ["dashboard-dark", "Dark theme", "Thème sombre", "الوضع الداكن"],
  ["dashboard-mobile", "Mobile", "Mobile", "الهاتف"],
] as const;

export function ProductGallery({ locale = "en", product = "ERPlus", slug = "erplus", views = erplusViews, note }: { locale?: Locale; product?: string; slug?: string; views?: readonly (readonly [string,string,string,string])[]; note?: string }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const i = localeIndex(locale), view = views[selected];
  const src = `/images/projects/${slug}/${view[0]}.webp`;
  const caption = note ?? ["Actual ERPlus interface · fictional demonstration records · captured 20 November 2026", "Interface ERPlus réelle · données fictives de démonstration · capture du 20 novembre 2026", "واجهة ERPlus الفعلية · بيانات تجريبية خيالية · التقطت في 20 نوفمبر 2026"][i];
  return <section className="yy-product-gallery" aria-label={product}>
    <div className="yy-gallery-controls">{views.map((item, index) => <button key={item[0]} type="button" className="yy-button yy-button-secondary" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item[i + 1]}</button>)}</div>
    <figure>
      <button type="button" className="yy-gallery-image" onClick={() => dialog.current?.showModal()} aria-label={["Enlarge screenshot", "Agrandir la capture", "تكبير لقطة الشاشة"][i]}>
        <Image src={src} alt={`${product} — ${view[i + 1]}`} width={view[0].includes("mobile") ? 780 : 2880} height={view[0].includes("mobile") ? 1688 : 1800} sizes="(max-width:760px) 94vw, 1100px" />
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
    <dialog ref={dialog} className="yy-gallery-dialog" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button className="yy-button" type="button" autoFocus onClick={() => dialog.current?.close()}>{["Close", "Fermer", "إغلاق"][i]}</button>
      <Image src={src} alt={`${product} — ${view[i + 1]}`} width={view[0].includes("mobile") ? 780 : 2880} height={view[0].includes("mobile") ? 1688 : 1800} sizes="96vw" />
      <p>{caption}</p>
    </dialog>
  </section>;
}
