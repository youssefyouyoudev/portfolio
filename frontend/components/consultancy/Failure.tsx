"use client";
import { usePathname } from "next/navigation";
export default function Failure({ reset }: { reset: () => void }) {
  const locale = usePathname().split("/")[1];
  const [title, retry] =
    locale === "fr"
      ? ["Cette page est indisponible.", "Réessayer"]
      : locale === "ar"
        ? ["تعذّر تحميل الصفحة.", "حاول مجددًا"]
        : ["This page couldn’t load.", "Try again"];
  return (
    <main className="yy-site">
      <section className="yy-container yy-page-header">
        <p className="yy-eyebrow">YoussefYouyou</p>
        <h1>{title}</h1>
        <button className="yy-button" onClick={reset}>
          {retry}
        </button>
      </section>
    </main>
  );
}
