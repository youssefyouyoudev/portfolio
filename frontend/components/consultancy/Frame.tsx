import Link from "next/link";
import profileCopy from "@/content/consultancy-profile.json";
import { ContactChannels } from "./ContactChannels";
import { ArrowUpRight } from "lucide-react";
import { Navbar, Brand } from "@/components/layout/Navbar";
import { copy, Locale, localePath } from "@/lib/consultancy";

import { LocaleDocument, ResetAnalytics } from "./Preferences";
import { getCommercialCopy } from "@/lib/commercial-copy";
export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <footer className="yy-footer">
      <div className="yy-container">
        <div className="yy-footer-top">
          <Link href={localePath(locale)} prefetch={false}>
            <Brand />
          </Link>
          <p>{t.footer}</p>
        </div>
        <ContactChannels locale={locale} />
        <div className="yy-footer-bottom">
          <span>
            © {new Date().getFullYear()} YoussefYouyou. {t.rights}
          </span>
          <nav aria-label={t.privacy}>
            <Link href={localePath(locale, "/pricing")}>{t.nav[4]}</Link>
            <Link href={localePath(locale, "/contact")}>{t.contactTitle}</Link>
            <Link href={localePath(locale, "/privacy-policy")}>
              {t.privacy}
            </Link>
            <Link href={localePath(locale, "/terms-and-conditions")}>
              {t.terms}
            </Link>
            <Link href={localePath(locale, "/cookies")}>{t.cookies}</Link>
            <ResetAnalytics locale={locale} compact/>
            <Link href={localePath(locale, "/cv")}>
              {profileCopy[locale].label}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
export async function Frame({
  children,
  locale = "en",
}: {
  children: React.ReactNode;
  locale?: Locale;
}) {
  const content = await getCommercialCopy(locale);
  return (
    <div
      className="yy-site"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <LocaleDocument locale={locale} />
      <Navbar locale={locale} nav={content.nav} />
      <main id="main-content">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
export function ProjectCTA({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <section className="yy-container">
      <div className="yy-final">
        <div>
          <h2>
            {locale === "en" ? "Let’s build something" : t.finalTitle}
            <br />
            <em>{locale === "en" ? "exceptional." : t.finalAccent}</em>
          </h2>
          <Link
            href={localePath(locale, "/start-project")}
            className="yy-button"
          >
            {locale === "en" ? "Start a project" : t.cta}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
