import type { Site } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

function resolve(href: string, locale: Locale) {
  return href.startsWith("/") ? `/${locale}${href === "/" ? "" : href}` : href;
}

export function SiteFooter({ site, locale }: { site: Site; locale: Locale }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="site-footer__name">{site.siteName}</p>
          <p className="site-footer__tagline">{site.tagline}</p>
          <p className="site-footer__contact">
            {site.ui.contact}: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
          </p>
        </div>
        {site.footerGroups.map((group) => (
          <div key={group.title}>
            <p className="site-footer__heading">{group.title}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <a href={resolve(link.href, locale)}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="site-footer__disclaimer">{site.disclaimer}</p>
      <p className="site-footer__copy">&copy; {new Date().getFullYear()} Mentawai One. {site.ui.rights}</p>
    </footer>
  );
}
