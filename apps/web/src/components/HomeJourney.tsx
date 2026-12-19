"use client";

import Image from "next/image";
import Link from "next/link";
import { chapters, makingPath, type Phase } from "@/lib/prototype-story";
import { localisedPath, type Locale } from "@/lib/i18n";
import type { Strand } from "@/lib/content";
import { ScrollJourney } from "./ScrollJourney";
import styles from "./ScrollJourney.module.css";

const covers: Record<string, string> = {
  "indigenous-stories": "/images/prototype/waterfront.webp",
  surf: "/images/prototype/surf.webp",
  food: "/images/prototype/food.webp",
  conservation: "/images/prototype/conservation.webp",
  "performing-arts-music": "/images/story/listening-room.webp",
  "building-mentawai-one": "/images/prototype/field-record.webp",
};
const montageLinks = ["surf", "food", "conservation"] as const;

const text = {
  en: {
    browse: "Browse programming", pilot: "Explore the pilot", making: "Follow the documentary",
    guide: "Island guide", rooms: "Live music", services: ["Transport", "Dining", "Activities"],
    tonight: "Friday evening · 19:30 WIB", schedule: "See the sample week",
    programme: ["Explore surf", "Explore food", "Explore conservation"], feature: "See the featured set",
    performanceAndLearning: "Explore performance and learning",
    free: "Free opening on the island channel", full: "Full set and replay on the venue station",
    support: "Where the subscription goes", recipients: ["Venue", "Mentawai TV", "Universal Artist Fund"],
    fund: "See the worked payout", doc: "Documentary in development",
    docSteps: ["Early conversations", "Decisions and work on the ground", "Preparations for launch"]
  },
  id: {
    browse: "Jelajahi program", pilot: "Jelajahi uji coba", making: "Ikuti dokumenternya",
    guide: "Panduan pulau", rooms: "Musik langsung", services: ["Transportasi", "Kuliner", "Aktivitas"],
    tonight: "Jumat malam · 19.30 WIB", schedule: "Lihat contoh jadwal mingguan",
    programme: ["Jelajahi selancar", "Jelajahi kuliner", "Jelajahi konservasi"], feature: "Lihat siaran pilihan",
    performanceAndLearning: "Jelajahi pertunjukan dan pembelajaran",
    free: "Bagian pembuka gratis di kanal pulau", full: "Siaran lengkap dan tayangan ulang di kanal tempat",
    support: "Ke mana dana langganan mengalir", recipients: ["Pengelola tempat", "Mentawai TV", "Dana Artis Universal"],
    fund: "Lihat contoh bagi hasil", doc: "Dokumenter dalam pengembangan",
    docSteps: ["Percakapan awal", "Keputusan dan pekerjaan di lapangan", "Persiapan peluncuran"]
  }
};

export function HomeJourney({ locale, title, strands }: {
  locale: Locale;
  title: string;
  strands: Strand[];
}) {
  const copy = text[locale];
  const url = (path: string) => localisedPath(locale, path);

  function panel(index: number, phase: Phase, compact: boolean) {
    switch (index) {
      case 0:
        return phase >= (compact ? 3 : 2) ? (
          <div className={styles.actions}>
            <Link className={styles.action} href={url("pilot")}>{copy.pilot} ↗</Link>
            <Link className={styles.quietLink} href={url(makingPath)}>{copy.making}</Link>
          </div>
        ) : null;
      case 1:
        return phase !== 3 ? (
          <div className={styles.actions}>
            <Link className={styles.action} href={url("programming/" + montageLinks[phase])}>{copy.programme[phase]} ↗</Link>
          </div>
        ) : (
          <div className={styles.box}>
            <p className={styles.tag}>{copy.browse}</p>
            <div className={styles.listLinks}>
              {strands.map(strand => (
                <Link className={styles.programmeCover} key={strand.slug} href={url("programming/" + strand.slug)}>
                  {covers[strand.slug] ? <Image src={covers[strand.slug]} alt="" fill sizes="(max-width: 1023px) 45vw, 20vw" /> : null}
                  <span>{strand.title}</span>
                </Link>
              ))}
            </div>
          </div>
        );
      case 2:
        return phase >= 1 ? (
          <div className={styles.box}>
            <h3>{copy.guide}</h3>
            <ul className={styles.rows}>
              {copy.services.map(service => <li key={service}>{service}</li>)}
              <li className={phase >= 2 ? styles.featured : undefined}>
                {copy.rooms}{phase >= 2 ? <small>{copy.tonight}</small> : null}
              </li>
            </ul>
            {phase === 3 ? <div className={styles.actions}><Link className={styles.action} href={url("pilot#music-schedule")}>{copy.schedule} ↗</Link></div> : null}
          </div>
        ) : null;
      case 3:
        return phase >= 2 ? (
          <div className={styles.box}>
            <ul className={styles.rows}><li>{copy.free}</li><li>{copy.full}</li></ul>
            <div className={styles.actions}>
              {phase === 3 ? <Link className={styles.action} href={url("pilot#friday-feature")}>{copy.feature} ↗</Link> : null}
              <Link className={phase === 3 ? styles.quietLink : styles.action} href={url("programming#performance-and-learning")}>{copy.performanceAndLearning} ↗</Link>
            </div>
          </div>
        ) : null;
      case 4:
        return phase >= 1 ? (
          <div className={styles.box}>
            <p className={styles.tag}>{copy.support}</p>
            {phase >= 2 ? <ul className={styles.rows}>{copy.recipients.map(name => <li key={name}>{name}</li>)}</ul> : <p>{copy.rooms} · {copy.guide}</p>}
            {phase === 3 ? <div className={styles.actions}><Link className={styles.action} href={url("pilot#revenue-share")}>{copy.fund} ↗</Link></div> : null}
          </div>
        ) : null;
      case 5:
        return (
          <div className={styles.box}>
            <p className={styles.tag}>{copy.doc}</p>
            {phase >= 2 ? <ul className={styles.rows}>{copy.docSteps.map(step => <li key={step}>{step}</li>)}</ul> : null}
            <div className={styles.actions}>
              <Link className={styles.action} href={url(makingPath)}>{copy.making} ↗</Link>
              {phase === 3 ? <Link className={styles.quietLink} href={url("programming")}>{copy.browse}</Link> : null}
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  return <ScrollJourney kind="home" locale={locale} title={title} chapters={chapters.home[locale]} renderPanel={panel} />;
}
