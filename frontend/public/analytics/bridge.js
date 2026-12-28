// A dedicated document keeps GA's automatic DOM listeners away from inquiry fields,
// outbound contact links, browser history and the top-level referring URL.
(() => {
  if (window.parent === window) return;
  let id;
  const props = ["locale", "kind", "reason", "service", "project", "destination", "step"];
  window.dataLayer = [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  window.addEventListener("message", event => {
    if (event.origin !== location.origin || event.source !== parent) return;
    const data = event.data;
    if (data?.channel !== "yy-measure-v1" || typeof data.id !== "string" ||
      !/^G-[A-Z0-9]{5,20}$/.test(data.id) || (id && id !== data.id) ||
      typeof data.path !== "string" || data.path.length > 200 ||
      !/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(data.path) ||
      /^\/(?:(?:ar|fr)\/)?(?:admin|login|dashboard|api|private|register|reset-password|auth)(?:\/|$)/.test(data.path) ||
      /\d{7}|[a-f0-9]{24}/.test(data.path) ||
      !data.props || typeof data.props !== "object" || Array.isArray(data.props) ||
      Object.keys(data.props).some(key => !props.includes(key)) ||
      Object.keys(data).some(key => !["channel","id","path","event","props"].includes(key)) ||
      typeof data.event !== "string" || !/^[a-z][a-z_]{0,39}$/.test(data.event)) return;
    let age;
    try {
      age = Date.now() - Number(localStorage.getItem("yy-analytics-decided"));
      if (localStorage.getItem("yy-analytics-consent") !== "accepted" || age < 0 || age >= 150 * 86400000) return;
    }
    catch { return; }
    const safe = { page_location: location.origin + data.path, page_referrer: "", page_title: data.path };
    if (!id) {
      id = data.id;
      gtag("js", new Date());
      gtag("config", id, { ...safe, send_page_view: false, allow_google_signals: false,
        cookie_expires: Math.floor((150 * 86400000 - age) / 1000), cookie_update: false,
        allow_ad_personalization_signals: false, cookie_flags: "SameSite=Lax;Secure" });
      const tag = document.createElement("script");
      tag.async = true;
      tag.referrerPolicy = "no-referrer";
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(tag);
    }
    for (const key of props) {
      const value = data.props?.[key];
      if (typeof value === "string" && /^[a-z0-9/-]{1,100}$/i.test(value) && !/\d{7}/.test(value)) {
        safe[key] = value;
      }
    }
    gtag("event", data.event, safe);
  });
})();
