import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { EditorialCover, EditorialFigure } from "@/components/EditorialVisuals";
import { MakingDocumentary } from "@/components/MakingDocumentary";
import { ProgrammeStory } from "@/components/ProgrammeStory";
import { getSite, getStrand, getStrands, strandSlugs } from "@/lib/content";
import { strandArt } from "@/lib/editorial-art";
import { isLocale, localisedPath, locales } from "@/lib/i18n";
import { alternates } from "@/lib/meta";

type Props = { params: Promise<{ locale: string; strand: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => strandSlugs().map((strand) => ({ locale, strand })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, strand } = await params;
  if (!isLocale(locale)) return {};
  const item = getStrand(strand, locale);
  return item ? { title: item.title, description: item.tagline, alternates: alternates(locale, `programming/${strand}`) } : {};
}

export default async function StrandPage({ params }: Props) {
  const { locale, strand } = await params;
  if (!isLocale(locale)) notFound();
  const item = getStrand(strand, locale);
  if (!item) notFound();
  if (strand === "building-mentawai-one") return <MakingDocumentary locale={locale} />;
  const site = getSite(locale);
  const images = strandArt[strand];
  const eyebrow = <><Link href={localisedPath(locale, "programming")}>{site.ui.programming}</Link> / {item.status}</>;
  const hasStory = strand === "indigenous-stories" || strand === "surf" || strand === "food" || strand === "conservation" || strand === "performing-arts-music";
  return (
    <>
      {hasStory ? (
        <ProgrammeStory slug={strand} title={item.title} tagline={item.tagline} eyebrow={eyebrow} locale={locale} />
      ) : images ? (
        <EditorialCover art={images[0]} locale={locale} title={item.title} body={item.tagline} eyebrow={eyebrow} />
      ) : (
        <section className="hero hero--compact">
          <div className="hero__signal" aria-hidden="true" />
          <div className="hero__content">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{item.title}</h1>
            <p className="lede">{item.tagline}</p>
          </div>
        </section>
      )}
      <section className="section split" id={hasStory ? "story-details" : undefined} style={hasStory ? { scrollMarginTop: "var(--tv-header-height)" } : undefined}>
        <div className="prose">
          {item.description.split(/\n\n+/).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {images && !hasStory ? <EditorialFigure art={images[1]} locale={locale} sizes="(max-width: 760px) 100vw, 52vw" /> : null}
          {hasStory ? <Link className="text-link" href={localisedPath(locale, "programming")}>{site.ui.programming} ↗</Link> : null}
        </div>
        <aside className="facts">
          <p className="facts__heading">{site.ui.plannedFormats}</p>
          <ul>
            {item.formats.map((format) => (
              <li key={format}>{format}</li>
            ))}
          </ul>
          {item.partners?.length ? (
            <>
              <p className="facts__heading">{site.ui.linkedInstitutions}</p>
              <ul>
                {item.partners.map((partner) => (
                  <li key={partner}>{partner}</li>
                ))}
              </ul>
            </>
          ) : null}
        </aside>
      </section>
      <Blocks blocks={item.blocks ?? []} locale={locale} site={site} strands={getStrands(locale)} />
    </>
  );
}
