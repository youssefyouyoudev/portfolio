"use client";
import { analyticsConsent } from "./measurement-policy";

export const touchKey = "yy-campaign-session";
const tags = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type Touch = Partial<Record<typeof tags[number], string>> & { landing_page: string; referrer?: string };
type Touches = { first_touch: Touch; last_touch: Touch };

export function publicPath(path: string) {
  return /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(path) && path.length <= 200 &&
    !/^\/(?:(?:ar|fr)\/)?(?:admin|login|dashboard|api|private|register|reset-password|auth)(?:\/|$)/.test(path) &&
    !/\d{7}|[a-f0-9]{24}/.test(path);
}

function campaignLabel(value: string) {
  return /^[a-z0-9][a-z0-9_-]{0,59}$/i.test(value) &&
    !/\d{7}|[a-f0-9]{24}|password|secret|token|phone|address/i.test(value);
}

function referral(value: string) {
  try {
    const url = new URL(value);
    if (!/^https?:$/.test(url.protocol) || url.hostname === location.hostname ||
        !/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(url.hostname) || /\d{7}/.test(url.hostname)) return;
    return url.protocol+"//"+url.hostname;
  } catch { return; }
}

function cleanTouch(source: Touch) {
  if (typeof source?.landing_page !== "string" || !publicPath(source.landing_page)) return;
  const result: Touch = { landing_page: source.landing_page };
  if (source.referrer) result.referrer = referral(source.referrer);
  for (const key of tags) {
    const value = source[key];
    if (typeof value === "string" && campaignLabel(value)) result[key] = value;
  }
  return result;
}

export function attributionForInquiry() {
  try {
    if (analyticsConsent() !== "accepted") return;
    const raw: Touches = JSON.parse(sessionStorage.getItem(touchKey) ?? "null");
    const first_touch = cleanTouch(raw?.first_touch);
    const last_touch = cleanTouch(raw?.last_touch);
    // Flat fields preserve the CRM’s existing source reports.
    if (first_touch && last_touch) return { ...last_touch, first_touch, last_touch };
  } catch { /* Optional storage may be disabled. */ }
}

let entered = false;
export function rememberAttribution() {
  try {
    if (analyticsConsent() !== "accepted") return;
    const url = new URL(location.href);
    const previous = attributionForInquiry();
    const current = cleanTouch({
      landing_page: url.pathname,
      referrer: entered ? "" : document.referrer,
      ...Object.fromEntries(tags.map(key => [key, url.searchParams.get(key)])),
    });
    if (!current) return;
    entered = true;
    // document.referrer remains the initial referrer throughout client navigation.
    // Only a new campaign or an actual external entry should advance last touch.
    const entry = performance.getEntriesByType("navigation")[0];
    const external = current.referrer && entry && new URL(entry.name).pathname === url.pathname;
    if (previous && !external && !tags.some(key => current[key])) return;
    const touches = { first_touch: previous?.first_touch ?? current, last_touch: current };
    sessionStorage.setItem(touchKey, JSON.stringify(touches));
  } catch { /* Inquiries remain usable when optional storage is blocked. */ }
}
