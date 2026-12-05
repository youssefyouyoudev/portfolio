"use client";

import { useState } from "react";

export function CvDownloadButton() {
  const [loading, setLoading] = useState(false);

  async function download(event:React.MouseEvent<HTMLAnchorElement>) {
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(loading)return;
    setLoading(true);
    let url = "/cv/youssef-youyou-cv.pdf";
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "https://api.youssefyouyou.com"}/api/cv-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ source: "portfolio-cv-page" }),
      });
      if (response.ok) {
        const data = (await response.json()) as { download_url?: string };
        url = data.download_url ?? url;
      }
    } catch {
      // Preserve the local PDF fallback when the optional download counter is unavailable.
    } finally {
      setLoading(false);
      window.location.href = url;
    }
  }

  return (
    <a href="/cv/youssef-youyou-cv.pdf" onClick={download} aria-busy={loading} className="mt-6 inline-flex rounded-full bg-emerald-300 px-5 py-3 font-bold text-slate-950 transition hover:bg-white">
      {loading ? "Preparing download..." : "Download PDF"}
    </a>
  );
}
