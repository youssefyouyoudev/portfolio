"use client";

type AnalyticsWindow=typeof window&{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;yyGaConfigured?:string;plausible?:(event:string,options?:{props?:Record<string,string|number|boolean>})=>void;[key:`ga-disable-${string}`]:boolean|undefined};

export function analyticsLocationAllowed(){
 if(typeof window==="undefined"||/^\/(?:admin|api)(?:\/|$)/.test(window.location.pathname))return false;
 const url=new URL(window.location.href);
 // Public routes never need contact details, access tokens or arbitrary free text in analytics.
 return ![...url.searchParams].some(([key,value])=>/email|phone|name|message|token|secret|password|address/i.test(key)||/@|\b\d{9,}\b/.test(value))&&!/@|token=|password=/i.test(url.hash);
}
export function analyticsConsent(){try{return localStorage.getItem("yy-analytics-consent")??"pending";}catch{return "declined";}}
export function configureGoogleAnalytics(){
 if(typeof window==="undefined")return;
 const id=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;if(!id)return;
 const w=window as AnalyticsWindow,allowed=analyticsConsent()==="accepted"&&analyticsLocationAllowed();w[`ga-disable-${id}`]=!allowed;if(!allowed)return;
 w.dataLayer??=[];w.gtag??=(...args:unknown[])=>{w.dataLayer!.push(args);};
 const location=window.location.origin+window.location.pathname;
 let referrer="";try{referrer=document.referrer?new URL(document.referrer).origin:"";}catch{}
 w.gtag("set",{page_location:location,page_referrer:referrer});
 if(w.yyGaConfigured!==id){w.gtag("js",new Date());w.gtag("config",id,{page_location:location,page_referrer:referrer,allow_google_signals:false,allow_ad_personalization_signals:false});w.yyGaConfigured=id;}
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

export function trackEvent(name: AnalyticsEventName, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  if(analyticsConsent()!=="accepted"||!analyticsLocationAllowed())return;

  configureGoogleAnalytics();
  if(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)(window as AnalyticsWindow).gtag?.("event",name,{...props,page_location:window.location.origin+window.location.pathname});

  const w = window as typeof window & {
    plausible?: (event: string, options?: { props?: Record<string, string | number | boolean> }) => void;
  };

  w.plausible?.(name, props ? { props } : undefined);
}
