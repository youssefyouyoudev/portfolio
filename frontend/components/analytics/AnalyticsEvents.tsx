"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsEvents, trackEvent, configureGoogleAnalytics, analyticsLocationAllowed } from "@/lib/analytics";

function eventForLink(link: HTMLAnchorElement) {
  const href = link.getAttribute("href") ?? "";
  const label = (link.textContent ?? "").trim().toLowerCase();

  if (/wa\.me|whatsapp/i.test(href) || label.includes("whatsapp")) return analyticsEvents.whatsappClick;
  if (href.startsWith("mailto:")) return analyticsEvents.emailClick;
  if (/\/cv-download|\.pdf(?:$|\?)/i.test(href) || label.includes("download cv")) return analyticsEvents.cvDownload;
  if (/\/projects(?:\/|$)|#projects/.test(href)) return analyticsEvents.projectClick;
  if (/\/free-website-audit(?:$|\?)/.test(href)) return "website_review_clicked";
  if (/\/hire-|\/work-with-me|\/start-project(?:$|\?)|#contact|\/contact(?:$|\?)/.test(href)) return analyticsEvents.hireCtaClick;
  if (/calendly|calendar|booking|book-a-call/i.test(href + label)) return analyticsEvents.bookingCallClick;
  return null;
}

export function AnalyticsEvents() {
  const pathname = usePathname();
  const lastView = useRef<string | null>(null);
  useEffect(() => {
    const view = () => {
      configureGoogleAnalytics();
      if(!analyticsLocationAllowed())return;
      try { if(localStorage.getItem("yy-analytics-consent")!=="accepted"||lastView.current===pathname)return; } catch { return; }
      lastView.current=pathname;
      const path = pathname.replace(/^\/(fr|ar)(?=\/|$)/, "");
      const locale=/^\/(fr|ar)(?=\/|$)/.exec(pathname)?.[1]??"en";
      if (path === "/pricing") trackEvent("pricing_view",{locale});
      else if (path.startsWith("/services/")) trackEvent("service_view", { service: path.split("/")[2] });
      else if (path.startsWith("/projects/")) trackEvent("case_study_view", { project: path.split("/")[2] });
    };
    view();
    window.addEventListener("yy-consent", view);
    return () => window.removeEventListener("yy-consent", view);
  }, [pathname]);
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!(link instanceof HTMLAnchorElement)) return;

      const eventName = link.dataset.analyticsEvent ?? eventForLink(link);
      if (!eventName) return;

      trackEvent(eventName, {
        // Never transmit mailto addresses, query strings or free-form text.
        destination: link.protocol === "mailto:" ? "email" : /wa\.me|whatsapp/i.test(link.href) ? "whatsapp" : link.origin!==window.location.origin ? "external" : new URL(link.href).pathname,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
