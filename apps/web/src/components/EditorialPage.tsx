import { Fragment } from "react";
import Link from "next/link";
import { pageArt } from "@/lib/editorial-art";
import type { Page, Site, Strand } from "@/lib/content";
import { localisedPath, type Locale } from "@/lib/i18n";
import { Blocks } from "./Blocks";
import { EditorialScrollStory } from "./EditorialScrollStory";
import { EditorialBand, EditorialCover, ProgrammeShelf } from "./EditorialVisuals";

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
  const [cover, ...supporting] = artwork;
  const illustrationAfter = slug === "roadmap" ? "timeline" : slug === "partners" ? "cards" : "intro";
  const anchor = Math.max(0, content.findIndex(block => block.type === illustrationAfter));
  const target = hero.ctaHref && (hero.ctaHref.startsWith("/") ? localisedPath(locale, hero.ctaHref) : hero.ctaHref);

  return (
    <>
      <EditorialCover art={cover} locale={locale} title={hero.title} eyebrow={hero.eyebrow} body={hero.body}>
        {target && hero.ctaLabel ? <Link className="button" href={target}>{hero.ctaLabel} ↗</Link> : null}
      </EditorialCover>
      {content.map((block, index) => (
        <Fragment key={index}>
          {slug === "programming" && block.type === "strands" ? (
            <ProgrammeShelf strands={strands} locale={locale} title={block.title} eyebrow={block.eyebrow} />
          ) : <Blocks blocks={[block]} {...context} />}
          {index === anchor ? <EditorialBand images={supporting} locale={locale} /> : null}
        </Fragment>
      ))}
      {content.length === 0 ? <EditorialBand images={supporting} locale={locale} /> : null}
    </>
  );
}
