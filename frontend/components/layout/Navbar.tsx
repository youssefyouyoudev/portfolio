"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Globe2, ArrowUpRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { languages, Locale, localePath, locales } from "@/lib/consultancy";
import { usePathname } from "next/navigation";
import { ContactChannels } from "@/components/consultancy/ContactChannels";
import { MarketPicker } from "@/components/consultancy/Market";
export function Brand() {
  return (
    <span className="yy-brand" dir="ltr">
      <span className="yy-symbol" aria-hidden="true" />
      <span>
        <span className="yy-wordmark">YoussefYouyou</span>
        <small>SOFTWARE CONSULTANCY</small>
      </span>
    </span>
  );
}
export function Navbar({
  locale = "en",
  nav = [
    "Home",
    "Services",
    "Solutions",
    "Our Work",
    "Pricing",
    "About",
    "Insights",
  ],
}: {
  locale?: Locale;
  nav?: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null),
    drawer = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const basePath = pathname.replace(/^\/(fr|ar)(?=\/|$)/, "") || "/";
  function translatedPath(target: Locale) {
    const equivalent = Array.from(
      document.querySelectorAll<HTMLLinkElement>(
        'link[rel="alternate"][hreflang]',
      ),
    ).find((link) => link.hreflang === target);
    if (equivalent) return new URL(equivalent.href).pathname;
    if (basePath.startsWith("/blog/")) return localePath(target, "/blog");
    if (basePath.startsWith("/locations/"))
      return localePath(target, "/morocco");
    if (
      basePath.startsWith("/services/") ||
      basePath.includes("developpeur-") ||
      basePath.includes("developer-")
    )
      return localePath(target, "/services");
    return localePath(target, basePath);
  }
  const links = [
    "/",
    "/services",
    "/solutions",
    "/projects",
    "/pricing",
    "/about",
    "/blog",
  ];
  const labels =
    locale === "en"
      ? ["Work", "Expertise", "Solutions", "Insights", "About"]
      : locale === "fr"
        ? ["Réalisations", "Expertise", "Solutions", "Articles", "À propos"]
        : ["الأعمال", "الخبرات", "الحلول", "المقالات", "عنّي"];
  const action =
    locale === "en"
      ? "Start a project"
      : locale === "fr"
        ? "Lancer un projet"
        : "ابدأ مشروعًا";
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = [
          toggle.current,
          ...Array.from(
            drawer.current?.querySelectorAll<HTMLElement>("a,button,select") ??
              [],
          ),
        ].filter(Boolean) as HTMLElement[];
        const first = controls[0],
          last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header
      className="yy-nav"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <a className="yy-skip" href="#main-content">
        {locale === "ar"
          ? "انتقل إلى المحتوى"
          : locale === "fr"
            ? "Aller au contenu"
            : "Skip to content"}
      </a>
      <div className="yy-container yy-nav-inner">
        <Link href={localePath(locale)} prefetch={false}>
          <Brand />
        </Link>
        <nav className="yy-desktop-links" aria-label={nav[0]}>
          {[3, 1, 2, 6, 5]
            .map((n) => links[n])
            .map((href, i) => (
              <Link
                prefetch={false}
                key={href}
                href={localePath(locale, href)}
                aria-current={
                  basePath === href || basePath.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
              >
                {labels[i]}
              </Link>
            ))}
        </nav>
        <div className="yy-nav-actions">
          {basePath !== "/" && (
            <span className="yy-nav-market">
              <MarketPicker locale={locale} />
            </span>
          )}
          <span className="language">
            <Globe2 size={16} />
            <select
              aria-label={
                locale === "ar"
                  ? "اللغة"
                  : locale === "fr"
                    ? "Langue"
                    : "Language"
              }
              value={locale}
              onChange={(event) => {
                window.location.href = translatedPath(
                  event.target.value as Locale,
                );
              }}
            >
              {locales.map((l) => (
                <option key={l} value={l}>
                  {l === locale ? l.toUpperCase() : languages[l]}
                </option>
              ))}
            </select>
          </span>
          <ThemeToggle locale={locale} />
          <Link
            prefetch={false}
            className="yy-button yy-nav-cta"
            href={localePath(locale, "/start-project")}
          >
            {action}
            <ArrowUpRight size={15} />
          </Link>
          <button
            ref={toggle}
            className="yy-icon-button yy-menu-toggle"
            aria-label={
              locale === "ar"
                ? open
                  ? "إغلاق القائمة"
                  : "فتح القائمة"
                : locale === "fr"
                  ? open
                    ? "Fermer le menu"
                    : "Ouvrir le menu"
                  : open
                    ? "Close navigation"
                    : "Open navigation"
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          ref={drawer}
          id="mobile-navigation"
          className="yy-mobile-links"
          aria-label={locale === "ar" ? "القائمة" : "Navigation"}
        >
          <MarketPicker locale={locale} />
          {links.map((href, i) => (
            <Link
              prefetch={false}
              key={href}
              href={localePath(locale, href)}
              onClick={() => setOpen(false)}
            >
              {nav[i]}
            </Link>
          ))}
          <Link
            prefetch={false}
            className="yy-button"
            href={localePath(locale, "/start-project")}
            onClick={() => setOpen(false)}
          >
            {action}
            <ArrowUpRight size={16} />
          </Link>
          <ContactChannels locale={locale} />
        </nav>
      )}
    </header>
  );
}
