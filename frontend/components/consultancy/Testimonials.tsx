"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { localePath, type Locale } from "@/lib/consultancy";

const endpoint = (process.env.NEXT_PUBLIC_API_URL ?? "https://api.youssefyouyou.com") + "/api/testimonials";

type Reference = {
  id: number;
  name: string;
  company: string;
  website: string | null;
  role: string;
  quote: string;
  photo: boolean;
  logo: boolean;
  project: string;
};

export function Testimonials({ locale, caseLabel }: { locale: Locale; caseLabel: string }) {
  const [list, setList] = useState<{ locale: Locale; rows: Reference[] }>();

  useEffect(() => {
    // Revocable content must stay out of the shared homepage HTML and the Next image cache.
    let request: AbortController | undefined;
    let timer: number | undefined;
    async function refresh() {
      request?.abort();
      window.clearTimeout(timer);
      if (document.hidden) return;
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(endpoint + "?locale=" + locale, {
          cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal,
        });
        const data = response.ok ? (await response.json()).data : [];
        if (controller === request) setList({ locale, rows: Array.isArray(data) ? data : [] });
      } catch {
        if (controller === request) setList(undefined);
      } finally {
        window.clearTimeout(timeout);
        if (controller === request && !document.hidden) timer = window.setTimeout(refresh, 60000);
      }
    }
    function clear() {
      request?.abort();
      request = undefined;
      window.clearTimeout(timer);
    }
    function visibility() {
      clear();
      setList(undefined);
      if (!document.hidden) void refresh();
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) visibility();
    }
    void refresh();
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pageshow", restore);
    return () => {
      clear();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pageshow", restore);
    };
  }, [locale]);

  if (list?.locale !== locale || !list.rows.length) return null;
  return (
    <section className="yy-container yy-section">
      <h2>{{ en: "Client perspectives", fr: "Témoignages clients", ar: "آراء العملاء" }[locale]}</h2>
      {list.rows.map((item) => (
        <figure key={item.id} className="yy-panel">
          <blockquote>{item.quote}</blockquote>
          <figcaption>
            {item.photo && <Image unoptimized src={endpoint + "/" + item.id + "/media/photo"} width={56} height={56} style={{ objectFit: "contain" }} alt="" />}
            {item.name} · {item.role} · {" "}
            {item.logo && <Image unoptimized src={endpoint + "/" + item.id + "/media/logo"} width={76} height={44} style={{ objectFit: "contain" }} alt="" />}
            {item.website?.startsWith("https://") ? <a href={item.website} rel="noopener noreferrer">{item.company}</a> : item.company}
            {" · "}<Link href={localePath(locale, "/projects/" + item.project)}>{caseLabel}</Link>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
