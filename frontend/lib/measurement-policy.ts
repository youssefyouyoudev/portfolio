// Enabling requires a reviewed build. Earlier untimed opt-ins do not transfer to the new purpose.
export const measurementEnabled = process.env.NEXT_PUBLIC_OPTIONAL_MEASUREMENT === "enabled";
export const consentDuration = 150 * 86400000;
export const consentKey = "yy-analytics-consent";
export const decidedKey = "yy-analytics-decided";
let denied = false;

export function analyticsConsent() {
  if (!measurementEnabled) return "disabled";
  try {
    if (denied) return "declined";
    const value = localStorage.getItem(consentKey);
    const age = Date.now() - Number(localStorage.getItem(decidedKey));
    if (age < 0 || age >= consentDuration) return "pending";
    return value==="accepted" || value==="declined" ? value : "pending";
  } catch { return "declined"; }
}

export function saveChoice(value:"accepted"|"declined") {
  try {
    localStorage.removeItem(consentKey);
    localStorage.setItem(decidedKey,String(Date.now()));
    localStorage.setItem(consentKey,value);
    denied=false;
  } catch { denied=true; }
}

export function purgeStaleChoice() {
  try {
    if (["disabled","pending"].includes(analyticsConsent())) {
      localStorage.removeItem(consentKey);
      localStorage.removeItem(decidedKey);
    }
  } catch { /* No storage available. */ }
}
