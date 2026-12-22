import { Fragment } from "react";
import Link from "next/link";
import { pageArt } from "@/lib/editorial-art";
import type { Page, Site, Strand } from "@/lib/content";
import { localisedPath, type Locale } from "@/lib/i18n";
import { Blocks } from "./Blocks";
import { EditorialScrollStory } from "./EditorialScrollStory";
import { InstitutionalStory } from "./InstitutionalStory";
import { EditorialBand, EditorialCover, ProgrammeCollaboration, ProgrammeShelf } from "./EditorialVisuals";
import styles from "./EditorialVisuals.module.css";

type Props = { page: Page; site: Site; locale: Locale; strands: Strand[] };

export function EditorialPage({ page, site, locale, strands }: Props) {
  const { slug, title, blocks } = page;
  const hero = blocks.find(block => block.type === "hero");
  const content = blocks.filter(block => block !== hero);
  const context = { locale, site, strands };

  if (slug === "live-events" || slug === "studios" || slug === "creators") {
    return (
      <>
        <EditorialScrollStory kind={slug} locale={locale} title={title} />
        <Blocks blocks={content} {...context} />
      </>
    );
  }

  const artwork = pageArt[slug];
  if (!artwork || !hero || hero.media) return <Blocks blocks={blocks} {...context} />;
  if ((slug === "vision" || slug === "cultural-protocols" || slug === "roadmap" || slug === "partners") && !hero.ctaHref) {
    return (
      <>
        <InstitutionalStory kind={slug} title={title} locale={locale} hero={hero} blocks={content} />
        <div id="story-details" style={{ scrollMarginTop: "var(--tv-header-height)" }}>
          <Blocks blocks={content} {...context} />
        </div>
      </>
    );
  }
  const [cover, ...supporting] = artwork;
  const illustrationAfter = slug === "roadmap" ? "timeline" : slug === "partners" ? "cards" : "intro";
  const anchor = Math.max(0, content.findIndex(block => block.type === illustrationAfter));
  const target = hero.ctaHref && (hero.ctaHref.startsWith("/") ? localisedPath(locale, hero.ctaHref) : hero.ctaHref);
  const hasPerformanceSection = slug === "programming" && content.some(block => block.type === "cards" && block.id === "performance-and-learning");
  const heroAction = target && hero.ctaLabel ? (
    <Link className={hasPerformanceSection ? styles.coverLink : "button"} href={target}>{hero.ctaLabel} ↗</Link>
  ) : null;

  return (
    <>
      <EditorialCover art={cover} locale={locale} title={hero.title} eyebrow={hero.eyebrow} body={hero.body} parallax={slug === "programming"}>
        {hasPerformanceSection ? (
          <div className={styles.coverActions}>
            <a className="button" href="#performance-and-learning">
              {locale === "id" ? "Pertunjukan dan pembelajaran" : "Performance and learning"} ↓
            </a>
            {heroAction}
          </div>
        ) : heroAction}
      </EditorialCover>
      {content.map((block, index) => {
        if (hasPerformanceSection && block.type === "cards" && block.id === "performance-and-learning") {
          return <ProgrammeCollaboration key={block.id} block={block} locale={locale} />;
        }
        return (
          <Fragment key={index}>
            {slug === "programming" && block.type === "strands" ? (
              <ProgrammeShelf strands={strands} locale={locale} title={block.title} eyebrow={block.eyebrow} />
            ) : <Blocks blocks={[block]} {...context} />}
            {index === anchor ? <EditorialBand images={supporting} locale={locale} /> : null}
          </Fragment>
        );
      })}
      {content.length === 0 ? <EditorialBand images={supporting} locale={locale} /> : null}
    </>
  );
}
