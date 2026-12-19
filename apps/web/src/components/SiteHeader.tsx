import Link from "next/link";
import type { Page, Site } from "@/lib/content";
import { localisedPath, type Locale } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteHeader({ site, pages, locale }: { site: Site; pages: Page[]; locale: Locale }) {
  const nav = pages.filter((page) => page.showInNav && page.slug !== "home");
  return (
    <header className="site-header">
      <Link href={localisedPath(locale)} className="wordmark" aria-label={site.siteName}>
        <span className="wordmark__signal" aria-hidden="true" />
        <span className="wordmark__name">Mentawai</span>
        <span className="wordmark__tv">TV</span>
      </Link>
      <input type="checkbox" id="nav-toggle" className="nav-toggle" aria-controls="site-navigation" />
      <label htmlFor="nav-toggle" className="nav-toggle__button">{site.ui.menu}</label>
      <nav id="site-navigation" className="site-nav" aria-label={site.ui.mainNav}>
        {nav.map((page) => (
          <Link key={page.slug} href={localisedPath(locale, page.slug)}>
            {page.navLabel}
          </Link>
        ))}
        <LanguageSwitch current={locale} label={site.ui.language} />
      </nav>
    </header>
  );
}
