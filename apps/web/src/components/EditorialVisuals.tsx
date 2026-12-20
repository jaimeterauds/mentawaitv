import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Block, Strand } from "@/lib/content";
import { conceptLabel, programmeCollaborationCovers, programmeCovers, type EditorialArt } from "@/lib/editorial-art";
import { localisedPath, type Locale } from "@/lib/i18n";
import { ParallaxCoverImage } from "./ParallaxCoverImage";
import { ProductionPath } from "./ProductionPath";
import styles from "./EditorialVisuals.module.css";

function focalPoint(art: EditorialArt) {
  return {
    "--art-focus": art.focus ?? "center",
    "--art-phone-focus": art.mobileFocus ?? art.focus ?? "center",
  } as CSSProperties;
}

export function EditorialCover({ art, locale, title, body, eyebrow, parallax, children }: {
  art: EditorialArt;
  locale: Locale;
  title: string;
  body?: string;
  eyebrow?: ReactNode;
  parallax?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={styles.cover} style={focalPoint(art)}>
      {parallax ? (
        <ParallaxCoverImage src={art.src} placement={art.placement} />
      ) : <Image src={art.src} alt="" fill priority sizes="100vw" className={styles.art} data-image-placement={art.placement} />}
      <span className={styles.imageStatus}>{conceptLabel(locale, art.review)}</span>
      <div className={styles.heading}>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {body ? <p className="lede">{body}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function EditorialFigure({ art, locale, sizes = "(max-width: 760px) 100vw, 62vw" }: {
  art: EditorialArt; locale: Locale; sizes?: string;
}) {
  return (
    <figure className={styles.figure} style={focalPoint(art)}>
      <div className={styles.picture}>
        <Image src={art.src} alt="" fill sizes={sizes} className={styles.art} data-image-placement={art.placement} />
      </div>
      <figcaption>
        <strong>{art.caption[locale]}</strong>
        <span>{conceptLabel(locale, art.review)}</span>
      </figcaption>
    </figure>
  );
}

export function EditorialBand({ images, locale }: { images: readonly EditorialArt[]; locale: Locale }) {
  if (images.length === 0) return null;
  return (
    <div className={styles.band} data-paired={images.length > 1}>
      {images.map(art => <EditorialFigure art={art} locale={locale} key={art.placement} sizes={images.length > 1 ? "(max-width: 760px) 100vw, 48vw" : "100vw"} />)}
    </div>
  );
}

function CardPicture({ cover, locale, sizes }: { cover: EditorialArt; locale: Locale; sizes: string }) {
  return (
    <div className={styles.cardPicture} style={focalPoint(cover)}>
      <Image src={cover.src} alt="" fill sizes={sizes} className={styles.art} data-image-placement={cover.placement} />
      <span className={styles.imageStatus}>{conceptLabel(locale, cover.review)}</span>
    </div>
  );
}

export function ProgrammeCollaboration({ block, locale }: { block: Extract<Block, { type: "cards" }>; locale: Locale }) {
  return (
    <section className="section" id={block.id} style={{ scrollMarginTop: "var(--tv-header-height)" }}>
      <div className="heading">
        <h2>{block.title}</h2>
        {block.body ? <p className="lede">{block.body}</p> : null}
      </div>
      <ProductionPath locale={locale} />
      <div className={styles.collaborationCards}>
        {block.items.map(item => {
          const cover = item.href ? programmeCollaborationCovers[item.href] : undefined;
          const body = (
            <>
              {cover ? <CardPicture cover={cover} locale={locale} sizes="(max-width: 760px) 100vw, 48vw" /> : null}
              <div className={styles.cardCopy}>
                <h3>{item.title} {item.href ? <span aria-hidden="true">↗</span> : null}</h3>
                <span>{item.body}</span>
              </div>
            </>
          );
          return item.href ? (
            <Link className={styles.shelfCard} key={item.title} href={item.href.startsWith("/") ? localisedPath(locale, item.href) : item.href}>{body}</Link>
          ) : <article className={styles.shelfCard} key={item.title}>{body}</article>;
        })}
      </div>
    </section>
  );
}

export function ProgrammeShelf({ strands, locale, title, eyebrow }: {
  strands: Strand[]; locale: Locale; title: string; eyebrow?: string;
}) {
  const documentarySlug = "building-mentawai-one";
  const ordered = [...strands].sort((a, b) => Number(b.slug === documentarySlug) - Number(a.slug === documentarySlug));
  return (
    <section className="section">
      <div className="heading">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      <div className={styles.shelf}>
        {ordered.map(strand => {
          const cover = programmeCovers[strand.slug];
          return (
            <Link
              className={styles.shelfCard}
              key={strand.slug}
              href={localisedPath(locale, "programming/" + strand.slug)}
              data-featured={strand.slug === documentarySlug}
            >
              {cover ? (
                <CardPicture cover={cover} locale={locale} sizes={strand.slug === documentarySlug ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 32vw"} />
              ) : null}
              <div className={styles.cardCopy}>
                <p>{strand.status}</p>
                <h3>{strand.title} <span aria-hidden="true">↗</span></h3>
                <span>{strand.tagline}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
