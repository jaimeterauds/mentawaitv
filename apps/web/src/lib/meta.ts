import type { Metadata } from "next";
import { localeLabels, locales, type Locale } from "./i18n";

export function alternates(locale: Locale, path = ""): Metadata["alternates"] {
  const suffix = path ? `/${path}` : "";
  return {
    canonical: `/${locale}${suffix}`,
    languages: Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, `/${l}${suffix}`]))
  };
}
