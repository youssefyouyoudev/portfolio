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
export function Workstation({
  gallery,
  locale,
}: {
  gallery: CaseImage[];
  locale: Locale;
}) {
  const [selected, choose] = useState("dashboard-light");
  const tabs = gallery.filter(
    (i) => i.width > i.height && i.id !== "dashboard-dark",
  );
  const current = tabs.find((i) => i.id === selected) ?? tabs[0];
  if (!current) return null;
  const dark =
    current.id === "dashboard-light" &&
    gallery.find((i) => i.id === "dashboard-dark");
  const screen = (image: CaseImage) => (
    <Image
      key={image.id}
      src={image.src}
      alt={image.alt[locale]}
      width={image.width}
      height={image.height}
      sizes="(max-width:900px) 88vw,40vw"
    />
  );
  return (
    <>
      <div className="device" dir="ltr">
        <div className="lid">
          {screen(current)}
          {dark && screen(dark)}
        </div>
        <div className="keyboard" />
        <div className="base" />
      </div>
      <div className="features">
        {tabs.map((item, i) => {
          const Icon =
            [LayoutDashboard, Users, Boxes, Wallet, PanelsTopLeft][i] ??
            PanelsTopLeft;
          return (
            <button
              type="button"
              key={item.id}
              aria-pressed={item.id === current.id}
              onClick={() => choose(item.id)}
            >
              <Icon size={20} />
              {item.label[locale]}
            </button>
          );
        })}
      </div>
      <p className="capture-note" aria-live="polite">
        {current.caption[locale]}
      </p>
    </>
  );
}
