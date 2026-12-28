"use client";

import { useEffect, useRef } from "react";
import { analyticsConsent, consentDuration, decidedKey } from "@/lib/measurement-policy";
import { rememberAttribution } from "@/lib/attribution";
import { usePathname } from "next/navigation";
import { analyticsEvents, trackEvent, configureGoogleAnalytics, analyticsLocationAllowed } from "@/lib/analytics";
import {professionalContact} from "@/lib/professional-contact";

function eventForLink(link: HTMLAnchorElement) {
  const channel=link.dataset.contactChannel;
  if(channel&&["email","telephone","whatsapp","linkedin","github","instagram","tiktok"].includes(channel))return channel==="telephone"?"telephone_clicked":`${channel}_clicked`;
  const official=professionalContact.profiles.find(profile=>link.href.replace(/\/$/,"")===profile.url.replace(/\/$/,""));
  if(official)return `${official.id}_clicked`;
  const href = link.getAttribute("href") ?? "";
  const label = (link.textContent ?? "").trim().toLowerCase();

  if (/wa\.me|whatsapp/i.test(href) || label.includes("whatsapp")) return analyticsEvents.whatsappClick;
  if (href.startsWith("mailto:")) return analyticsEvents.emailClick;
  if (href.startsWith("tel:")) return "telephone_clicked";
  if (/\/cv-download|\.pdf(?:$|\?)/i.test(href) || label.includes("download cv")) return analyticsEvents.cvDownload;
  if (/\/projects(?:\/|$)|#projects/.test(href)) return analyticsEvents.projectClick;
  if (/\/free-website-audit(?:$|\?)/.test(href)) return "website_review_clicked";
  if (/\/hire-|\/work-with-me|\/start-project(?:\/|$|\?)|#contact|\/contact(?:$|\?)/.test(href)) return analyticsEvents.hireCtaClick;
  if (/calendly|calendar|booking|book-a-call/i.test(href + label)) return analyticsEvents.bookingCallClick;
  return null;
}

export function AnalyticsEvents() {
  const pathname = usePathname();
  const lastView = useRef<string | null>(null);
  useEffect(() => {
    let timer:number|undefined;
    const view = () => {
      window.clearTimeout(timer);
      if (["accepted","declined"].includes(analyticsConsent())) {
        try {
          const expires = Number(localStorage.getItem(decidedKey)) + consentDuration;
          const delay = Math.min(86400000,Math.max(1,expires-Date.now()));
          timer = window.setTimeout(()=>window.dispatchEvent(new Event("yy-consent")),delay);
        } catch { /* Browser storage denied. */ }
      }
      configureGoogleAnalytics();
      if(!analyticsLocationAllowed()){lastView.current=null;return;}
      if(analyticsConsent()!=="accepted") return;
      rememberAttribution();
      if(lastView.current===pathname)return;
      lastView.current=pathname;
      const path = pathname.replace(/^\/(fr|ar)(?=\/|$)/, "");
      const locale=/^\/(fr|ar)(?=\/|$)/.exec(pathname)?.[1]??"en";
      trackEvent("page_view", {locale});
      if (path === "/pricing") trackEvent("pricing_view",{locale});
      else if (path.startsWith("/services/")) trackEvent("service_view", { service: path.split("/")[2] });
      else if (path.startsWith("/projects/")) trackEvent("case_study_view", { project: path.split("/")[2] });
    };
    function handleStorage(e:StorageEvent) {
      if (e.key === "yy-analytics-consent" || e.key === null) view();
    }
    view();
    window.addEventListener("yy-consent", view);
    window.addEventListener("storage",handleStorage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("yy-consent", view);
      window.removeEventListener("storage",handleStorage);
    };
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
        destination: link.protocol === "mailto:" ? "email" : link.protocol === "tel:" ? "telephone" : /wa\.me|whatsapp/i.test(link.href) ? "whatsapp" : link.origin!==window.location.origin ? "external" : new URL(link.href).pathname,
      });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
