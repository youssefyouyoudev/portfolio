"use client";
import Image from "next/image";
import { useState } from "react";
import {
  Users,
  Boxes,
  Wallet,
  PanelsTopLeft,
  LayoutDashboard,
} from "lucide-react";
import type { CaseImage } from "@/lib/case-types";
import type { Locale } from "@/lib/consultancy";
type Screen = Pick<CaseImage, "id" | "src" | "width" | "height"> & {
  alt: string;
  label: string;
  caption: string;
};

export function Workstation({ gallery, locale = "en" }: { gallery: Screen[]; locale?: Locale }) {
  const fullSize = { en: "View full-size screenshot", fr: "Voir la capture en taille réelle", ar: "عرض لقطة الشاشة بالحجم الكامل" }[locale];
  const [selected, choose] = useState("dashboard-light");
  const [previous, remember] = useState<Screen | null>(null);
  const tabs = gallery.filter((i) => i.id !== "dashboard-dark");
  const current = tabs.find((i) => i.id === selected) ?? tabs[0];
  if (!current) return null;
  const dark =
    current.id === "dashboard-light" &&
    gallery.find((i) => i.id === "dashboard-dark");
  const screen = (image: Screen) => (
    <Image
      key={image.id}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      quality={92}
      sizes="(max-width:900px) 86vw, (max-width:1440px) 57vw, 850px"
      onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
    />
  );
  return (
    <>
      <div className="erplus-showcase" dir="ltr">
        <div className="erplus-window-bar">
          <span className="erplus-window-marks" aria-hidden="true"><i /><i /><i /></span>
          <span>ERPlus</span>
          <a className={dark ? "erplus-full-size erplus-light-source" : "erplus-full-size"} href={current.src} target="_blank" rel="noopener noreferrer">{fullSize} ↗</a>
          {dark && <a className="erplus-full-size erplus-dark-source" href={dark.src} target="_blank" rel="noopener noreferrer">{fullSize} ↗</a>}
        </div>
        <div className="erplus-screen" data-erplus-screen data-transition={Boolean(previous)}>
          {previous && <div className="erplus-previous" aria-hidden="true">
            {screen(previous)}
            {previous.id === "dashboard-light" && gallery.find(i => i.id === "dashboard-dark") && screen(gallery.find(i => i.id === "dashboard-dark")!)}
          </div>}
          <div className="erplus-current">
            {screen(current)}
            {dark && screen(dark)}
          </div>
        </div>
      </div>
      <div className="features erplus-controls">
        {tabs.map((item, i) => {
          const Icon =
            [LayoutDashboard, Users, Boxes, Wallet, PanelsTopLeft][i] ??
            PanelsTopLeft;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={item.id === current.id}
              onClick={() => { if (item.id !== current.id) { remember(current); choose(item.id); } }}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </div>
      <p className="capture-note" aria-live="polite">
        {current.caption}
      </p>
    </>
  );
}
