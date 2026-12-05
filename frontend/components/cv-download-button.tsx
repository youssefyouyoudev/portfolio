"use client";

import { useState } from "react";

export function CvDownloadButton({href="/cv/youssef-youyou-cv.pdf",label="Download Professional Profile (PDF)",preparing="Preparing download...",source="portfolio-professional-profile"}:{href?:string;label?:string;preparing?:string;source?:string}) {
  const [loading, setLoading] = useState(false);

  async function download(event:React.MouseEvent<HTMLAnchorElement>) {
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(loading)return;
    setLoading(true);
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? "https://api.youssefyouyou.com"}/api/cv-download`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ source }),
        signal: AbortSignal.timeout(2000),
      });
    } catch {
      // Preserve the local PDF fallback when the optional download counter is unavailable.
    } finally {
      setLoading(false);
      window.location.href = href;
    }
  }

  return (
    <a href={href} onClick={download} aria-busy={loading} className="yy-button">
      {loading ? preparing : label}
    </a>
  );
}
