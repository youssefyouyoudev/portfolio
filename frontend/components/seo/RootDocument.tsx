import localFont from "next/font/local";
import type { Metadata } from "next";

import { ConsentAnalytics } from "@/components/analytics/ConsentAnalytics";
import { AnalyticsEvents } from "@/components/analytics/AnalyticsEvents";
import { LazyChat } from "@/components/chatbot/LazyChat";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import {professionalContact,officialSameAs} from "@/lib/professional-contact";
import "@/app/globals.css";
import "@/app/consultancy.css";
import "@/app/renaissance.css";
import "@/app/signature-materials.css";
import "@/app/erplus-showcase.css";

const manrope = localFont({
 src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
 weight: "200 800",variable:"--manrope"
});
const instrument = localFont({
 src: [
 {path:"../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",weight:"400",style:"normal"},
 {path:"../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",weight:"400",style:"italic"}
 ],variable:"--instrument",adjustFontFallback:"Times New Roman"
});
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
export const documentMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
  title: {
    default: "YoussefYouyou | Independent Software & AI Consultancy",
    // Individual routes provide already-branded absolute titles where needed.
    template: "%s",
  },
  description:
    "Youssef Youyou builds Laravel, React and Next.js business systems: APIs, dashboards, SaaS foundations and workflow automation for Morocco and remote clients.",
  applicationName: "YoussefYouyou Software Consultancy",
  authors: [{ name: "Youssef Youyou", url: siteUrl }],
  creator: "Youssef Youyou",
  publisher: "Youssef Youyou",
  category: "technology",
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Software & AI Consultancy in Morocco | YoussefYouyou",
    description:
      "Youssef Youyou builds Laravel, React and Next.js business systems: APIs, dashboards, SaaS foundations and workflow automation for Morocco and remote clients.",
    siteName: "YoussefYouyou",
    images: [{ url: new URL("/opengraph-image", siteUrl).href, width: 1200, height: 630, alt: "YoussefYouyou software consultancy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & AI Consultancy in Morocco | YoussefYouyou",
    description:
      "Youssef Youyou builds Laravel, React and Next.js business systems: APIs, dashboards, SaaS foundations and workflow automation for Morocco and remote clients.",
    images: [new URL("/opengraph-image", siteUrl).href],
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export function RootDocument({
  children, locale = "en", enhancements = true,
}: Readonly<{
  children: React.ReactNode; locale?: "en" | "fr" | "ar"; enhancements?: boolean;
}>) {
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={ [manrope.variable,instrument.variable,"h-full antialiased"].join(" ") }
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={[
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${siteUrl}/#person`,
            name: professionalContact.person,
            jobTitle: "Independent Software & AI Consultant",
            email: profile.email,
            url: siteUrl,
            address: { "@type": "PostalAddress", addressLocality: "Nador", addressCountry: "MA" },
            telephone: professionalContact.telephone,
            sameAs: officialSameAs,
            knowsLanguage: ["English", "French", "Arabic"],
            knowsAbout: ["Laravel development", "React development", "Next.js development", "SaaS development", "Admin dashboard development", "Business automation", "Business website development", "API development", "Server deployment and technical SEO"],
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${siteUrl}/#business`,
            name: `${professionalContact.brand} Software Consultancy`,
            url: siteUrl,
            logo: `${siteUrl}/brand/yy-email-mark.png`,
            image: `${siteUrl}/brand/founder.webp`,
            email: profile.email,
            description: "Independent software and AI consultancy based in Nador, Morocco, working with Moroccan and international clients.",
            telephone: professionalContact.telephone,
            contactPoint: { "@type": "ContactPoint", contactType: "Project inquiries", email: profile.email, telephone:professionalContact.telephone, availableLanguage: ["en", "fr", "ar"] },
            founder: { "@id": `${siteUrl}/#person` },
            areaServed: ["Morocco", "Nador", "Marrakech", "Casablanca", "Rabat", "Tangier", "Oujda", "Fez", "Agadir"],
            sameAs: officialSameAs,
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            name: "YoussefYouyou",
            url: siteUrl,
            inLanguage: ["en", "fr", "ar"],
            publisher: { "@id": `${siteUrl}/#person` },
          },
        ]} />
        <ThemeProvider>
          {children}
          {enhancements && <LazyChat />}
        </ThemeProvider>
        {enhancements && <AnalyticsEvents />}
        {enhancements && <ConsentAnalytics />}
      </body>
    </html>
  );
}
