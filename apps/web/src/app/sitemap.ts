import type { MetadataRoute } from "next";
import { getSite, pageSlugs, strandSlugs } from "@/lib/content";
import { defaultLocale, locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSite(defaultLocale).siteUrl.replace(/\/$/, "");
  const paths = ["", ...pageSlugs(), ...strandSlugs().map((slug) => `programming/${slug}`)];
  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${base}/${locale}${path ? `/${path}` : ""}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}/${l}${path ? `/${path}` : ""}`])) }
    }))
  );
}
