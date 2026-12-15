import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { FamilyBar } from "@/components/FamilyBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPages, getSite } from "@/lib/content";
import { isLocale, localeLabels, locales } from "@/lib/i18n";
import "../globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const site = getSite(locale);
  return {
    metadataBase: new URL(site.siteUrl),
    title: { default: `${site.siteName} | ${site.tagline}`, template: `%s | ${site.siteName}` },
    description: site.description,
    openGraph: { siteName: site.siteName, locale: localeLabels[locale].htmlLang.replace("-", "_"), type: "website" }
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const site = getSite(locale);
  const pages = getPages(locale);
  return (
    <html lang={localeLabels[locale].htmlLang} className={`${sans.variable} ${serif.variable}`} data-theme="tv">
      <body>
        <a className="skip-link" href="#main">{site.ui.skip}</a>
        <FamilyBar site={site} />
        <SiteHeader site={site} pages={pages} locale={locale} />
        <main id="main">{children}</main>
        <SiteFooter site={site} locale={locale} />
      </body>
    </html>
  );
}
