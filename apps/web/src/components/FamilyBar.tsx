import type { Site } from "@/lib/content";

export function FamilyBar({ site }: { site: Site }) {
  return (
    <div className="family-bar">
      <span className="family-bar__label">{site.ui.familyLabel}</span>
      <nav className="family-bar__links" aria-label={site.ui.familyLabel}>
        {site.family.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener">
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
