import Image from "next/image";
import Link from "next/link";
import type { Block, Site, Strand } from "@/lib/content";
import { localisedPath, type Locale } from "@/lib/i18n";
import { FilmPlayer } from "./FilmPlayer";
import { Pilot } from "./Pilot";

type Ctx = { locale: Locale; site: Site; strands: Strand[] };

function href(target: string, locale: Locale) {
  return target.startsWith("/") ? localisedPath(locale, target) : target;
}

function Heading({ eyebrow, title, body, level = 2 }: { eyebrow?: string; title?: string; body?: string; level?: 1 | 2 }) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <div className="heading">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      {title ? <Tag>{title}</Tag> : null}
      {body ? <p className="lede">{body}</p> : null}
    </div>
  );
}

function renderBlock(block: Block, index: number, ctx: Ctx) {
  const { locale, site, strands } = ctx;
  switch (block.type) {
    case "pilot":
      return <Pilot key={index} locale={locale} />;
    case "hero":
      return (
        <section className={block.poster && !block.media ? "hero hero--illustrated" : "hero"} key={index}>
          {block.media ? (
            <video className="hero__media" autoPlay muted loop playsInline poster={block.poster} aria-hidden="true">
              <source src={block.media} type="video/mp4" />
            </video>
          ) : block.poster ? (
            <Image src={block.poster} alt="" fill priority sizes="100vw" className="hero__still" />
          ) : (
            <div className="hero__signal" aria-hidden="true" />
          )}
          <div className="hero__content">
            <Heading eyebrow={block.eyebrow} title={block.title} body={block.body} level={1} />
            {block.ctaLabel && block.ctaHref ? (
              <Link className="button" href={href(block.ctaHref, locale)}>
                {block.ctaLabel}
              </Link>
            ) : null}
          </div>
          {block.posterCaption && block.poster ? <p className="hero__caption">{block.posterCaption}</p> : null}
        </section>
      );
    case "intro":
      return (
        <section className="section intro" key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} />
          <div className="prose">
            {block.body.split(/\n\n+/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>
      );
    case "cards":
      return (
        <section className="section" id={block.id} style={{ scrollMarginTop: "var(--tv-header-height)" }} key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} body={block.body} />
          <div className="cards">
            {block.items.map((item) => {
              const inner = (
                <>
                  {item.tag ? <span className="badge">{item.tag}</span> : null}
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </>
              );
              return item.href ? (
                <Link className="card card--link" key={item.title} href={href(item.href, locale)}>
                  {inner}
                </Link>
              ) : (
                <div className="card" key={item.title}>
                  {inner}
                </div>
              );
            })}
          </div>
        </section>
      );
    case "split":
      return (
        <section className="section split" key={index}>
          <div>
            <Heading eyebrow={block.eyebrow} title={block.title} />
            <div className="prose">
              {block.body.split(/\n\n+/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {block.linkLabel && block.href ? (
              <Link className="text-link" href={href(block.href, locale)}>
                {block.linkLabel} &rarr;
              </Link>
            ) : null}
          </div>
          <div className="split__visual" style={block.image ? { backgroundImage: `url(${block.image})` } : undefined} role={block.image ? "img" : undefined} aria-label={block.image ? block.imageAlt : undefined}>
            {!block.image ? <span className="split__glyph" aria-hidden="true" /> : null}
          </div>
        </section>
      );
    case "timeline":
      return (
        <section className="section" key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} body={block.body} />
          <ol className="timeline">
            {block.items.map((item) => (
              <li key={item.label + item.title}>
                <span className="timeline__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </section>
      );
    case "stats":
      return (
        <section className="section" key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} />
          <dl className="stats">
            {block.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      );
    case "strands":
      return (
        <section className="section" key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} body={block.body} />
          <div className="cards cards--strands">
            {strands.map((strand) => (
              <Link className="card card--link card--strand" key={strand.slug} href={localisedPath(locale, `programming/${strand.slug}`)}>
                <span className="badge">{strand.status}</span>
                <h3>{strand.title}</h3>
                <p>{strand.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      );
    case "film":
      return (
        <section className="section" key={index}>
          <Heading eyebrow={block.eyebrow} title={block.title} body={block.body} />
          <FilmPlayer
            title={block.title}
            media={block.media}
            poster={block.poster}
            captions={block.captions}
            captionsLang={locale}
            placeholder={site.ui.filmPending}
            playLabel={site.ui.play}
          />
        </section>
      );
    case "cta":
      return (
        <section className="section cta" key={index}>
          <h2>{block.title}</h2>
          {block.body ? <p className="lede">{block.body}</p> : null}
          <a className="button" href={block.href.startsWith("/") ? localisedPath(locale, block.href) : block.href}>
            {block.linkLabel}
          </a>
        </section>
      );
    default:
      return null;
  }
}

export function Blocks({ blocks, ...ctx }: { blocks: Block[] } & Ctx) {
  return <>{blocks.map((block, index) => renderBlock(block, index, ctx))}</>;
}
