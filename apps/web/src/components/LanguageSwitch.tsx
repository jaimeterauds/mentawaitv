"use client";

import { usePathname } from "next/navigation";
import { localeLabels, locales, type Locale } from "@/lib/i18n";

export function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.split("/").slice(2).join("/");
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      {locales.map((locale) => (
        <a
          key={locale}
          href={`/${locale}${rest ? `/${rest}` : ""}`}
          hrefLang={localeLabels[locale].htmlLang}
          lang={localeLabels[locale].htmlLang}
          title={localeLabels[locale].name}
          aria-current={locale === current ? "true" : undefined}
          onClick={(event) => {
            document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
            const journey = document.querySelector<HTMLElement>("[data-scroll-chapter-current]");
            const active = journey?.dataset.scrollChapterCurrent;
            const hash = window.location.hash;
            const target = hash ? document.getElementById(hash.slice(1)) : null;
            if (target && !journey?.contains(target)) event.currentTarget.hash = hash;
            else if (active) event.currentTarget.hash = active;
            else if (hash) event.currentTarget.hash = hash;
          }}
        >
          {localeLabels[locale].short}
        </a>
      ))}
    </div>
  );
}
