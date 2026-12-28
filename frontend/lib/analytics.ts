"use client";

import { publicPath, touchKey } from "./attribution";
import { analyticsConsent, purgeStaleChoice, saveChoice } from "./measurement-policy";
export { analyticsConsent } from "./measurement-policy";

type AnalyticsWindow = typeof window & {
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
let frame: HTMLIFrameElement | undefined;
let ready = false;
const queue: object[] = [];

export function analyticsLocationAllowed() {
  if (typeof window === "undefined" || !publicPath(location.pathname)) return false;
  const url = new URL(location.href);
  return ![...url.searchParams].some(([key,value]) =>
    /email|phone|name|message|token|secret|password|address/i.test(key) ||
    /@|\d{7}/.test(value)) && !/@|token=|password=/i.test(url.hash);
}

export function saveAnalyticsConsent(value: "accepted" | "declined") {
  saveChoice(value);
  configureGoogleAnalytics();
  window.dispatchEvent(new Event("yy-consent"));
}

function clearOptionalStorage() {
  try {
    sessionStorage.removeItem(touchKey);
    for (const cookie of document.cookie.split(";")) {
      const key = cookie.split("=")[0].trim();
      if (!/^_ga(?:_[a-z0-9]+)?$/i.test(key)) continue;
      for (const domain of ["", "; Domain=" + location.hostname, "; Domain=youssefyouyou.com"]) {
        document.cookie = key+"=; Max-Age=0; Path=/"+domain;
      }
    }
  } catch { /* Browser storage denied. */ }
}

export function configureGoogleAnalytics() {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  const accepted = analyticsConsent() === "accepted";
  const allowed = accepted && analyticsLocationAllowed();
  if (id) w[`ga-disable-${id}`] = !allowed;
  if (!allowed) {
    frame?.remove();
    frame = undefined;
    ready = false;
    queue.length = 0;
    if (!accepted) { clearOptionalStorage(); purgeStaleChoice(); }
    return;
  }
  if (!id || frame) return;
  const child = document.createElement("iframe");
  frame = child;
  child.hidden = true;
  child.tabIndex = -1;
  child.title = "Optional analytics";
  child.referrerPolicy = "no-referrer";
  child.src = "/analytics/frame.html";
  child.onload = () => {
    if (frame !== child || analyticsConsent() !== "accepted" || !analyticsLocationAllowed()) return;
    ready = true;
    for (const payload of queue.splice(0)) child.contentWindow?.postMessage(payload, location.origin);
  };
  document.body.appendChild(child);
}

export const analyticsEvents = {
  contactFormSubmit: "contact_form_submit",
  whatsappClick: "whatsapp_clicked",
  emailClick: "email_clicked",
  cvDownload: "cv_download",
  projectClick: "project_click",
  hireCtaClick: "hire_cta_click",
  bookingCallClick: "discovery_call_clicked",
} as const;

export type AnalyticsEventName =
  | (typeof analyticsEvents)[keyof typeof analyticsEvents]
  | (string & {});

export function trackEvent(name: AnalyticsEventName, props: Record<string,string|number|boolean> = {}) {
  if (typeof window === "undefined" || analyticsConsent() !== "accepted" ||
      !analyticsLocationAllowed() || !/^[a-z][a-z_]{0,39}$/.test(name)) return;
  const safe: Record<string,string> = {};
  for (const key of ["locale","kind","reason","service","project","destination","step"]) {
    const value = props[key];
    if (typeof value === "string" && /^[a-z0-9/-]{1,100}$/i.test(value) && !/\d{7}/.test(value)) safe[key] = value;
  }
  configureGoogleAnalytics();
  const event = {channel:"yy-measure-v1",id, path:location.pathname,event:name,props:safe};
  if (frame && ready) frame.contentWindow?.postMessage(event, location.origin);
  else if (frame && queue.length < 40) queue.push(event);
  // Keep the application event hook available when no provider is configured.
  try { (window as AnalyticsWindow).plausible?.(name, {props:safe}); }
  catch { /* Optional measurement must never prevent a successful inquiry. */ }
}
