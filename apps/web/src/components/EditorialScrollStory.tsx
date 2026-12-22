"use client";

import Link from "next/link";
import { editorialChapters, type EditorialStoryKind } from "@/lib/editorial-stories";
import { localisedPath, type Locale } from "@/lib/i18n";
import type { Phase } from "@/lib/prototype-story";
import { ScrollJourney } from "./ScrollJourney";
import { DocumentaryFilmstrip } from "./DocumentaryFilmstrip";
import { EditorialProductionFlow } from "./EditorialProductionFlow";
import styles from "./ScrollJourney.module.css";

const copy = {
  en: {
    proposed: "Proposed coverage", sample: "Pilot example",
    preview: "See the rotating Friday feature", schedule: "Explore the event schedule",
    open: "Free opening segment", replay: "Agreed venue replay",
    eventSteps: ["Attendance and event listing", "Separate audio and local recording", "Live stream from the venue", "Replay agreement and credits"],
    signal: "The production signal path",
    signals: ["Stage and house audio", "Camera and local capture", "Edit and rights review", "Island channel and replay"],
    pilot: "See this in the pilot", protocols: "Explore cultural protocols",
    creatorPath: "The creator pathway", makerSteps: ["Develop an idea", "Learn by doing", "Make and review", "Share and credit"],
    connect: "Get involved", documentary: "Documentary in development", outline: "Planned chapter",
    documentarySteps: ["Why this story is being told", "Life on the island and what is changing", "From the first visit to the decisions ahead", "Restoration and the proposed park expansion", "Fieldwork and the first opening"],
    conservationGoal: "Explore the conservation goal",
    fieldRecord: "Explore the field record",
  },
  id: {
    proposed: "Rencana liputan", sample: "Contoh uji coba",
    preview: "Lihat siaran pilihan Jumat", schedule: "Jelajahi jadwal pertunjukan",
    open: "Bagian pembuka gratis", replay: "Tayangan ulang yang disepakati",
    eventSteps: ["Informasi acara dan cara hadir", "Campuran audio dan rekaman lokal", "Siaran langsung dari tempat acara", "Persetujuan tayangan ulang dan kredit"],
    signal: "Alur sinyal produksi",
    signals: ["Panggung dan suara ruangan", "Kamera dan perekaman lokal", "Penyuntingan dan peninjauan hak", "Kanal pulau dan tayangan ulang"],
    pilot: "Lihat penerapannya dalam uji coba", protocols: "Jelajahi protokol budaya",
    creatorPath: "Jalur kreator", makerSteps: ["Kembangkan gagasan", "Belajar dengan praktik", "Buat dan tinjau", "Bagikan dan beri kredit"],
    connect: "Ikut terlibat", documentary: "Dokumenter dalam pengembangan", outline: "Rancangan bab",
    documentarySteps: ["Mengapa kisah ini dituturkan", "Kehidupan di pulau dan perubahannya", "Dari kunjungan awal hingga keputusan mendatang", "Pemulihan hutan dan rencana perluasan taman nasional", "Pekerjaan lapangan dan pembukaan pertama"],
    conservationGoal: "Lihat tujuan konservasi",
    fieldRecord: "Jelajahi catatan lapangan",
  },
};

export function EditorialScrollStory({ kind, locale, title }: {
  kind: EditorialStoryKind;
  locale: Locale;
  title: string;
}) {
  const ui = copy[locale];
  const url = (path: string) => localisedPath(locale, path);
  const chapters = editorialChapters(kind, locale);

  function panel(index: number, phase: Phase, compact: boolean) {
    if (phase === 0) return null;
    if (kind === "live-events") {
      return (
        <div className={styles.box}>
          <p className={styles.tag}>{index >= 2 ? ui.sample : ui.proposed}</p>
          <p><strong>{ui.eventSteps[index]}</strong></p>
          {index >= 2 && phase >= 2 ? <ul className={styles.rows}><li>{ui.open}</li><li>{ui.replay}</li></ul> : null}
          {phase === 3 ? (
            <div className={styles.actions}>
              <Link className={styles.action} href={url(index >= 2 ? "pilot#friday-feature" : "pilot#music-schedule")}>
                {index >= 2 ? ui.preview : ui.schedule} ↗
              </Link>
            </div>
          ) : null}
        </div>
      );
    }
    if (kind === "making") {
      return (
        <div className={styles.box}>
          <p className={styles.tag}>{ui.outline}</p>
          <p><strong>{ui.documentarySteps[index]}</strong></p>
          {phase === 3 && index === 3 ? <a href="#conservation-goal" className={styles.quietLink}>{ui.conservationGoal} ↓</a> : null}
          {phase === 3 && index === 4 ? <a href="#documentary-chapters" className={styles.quietLink}>{ui.fieldRecord} ↓</a> : null}
        </div>
      );
    }

    const studio = kind === "studios";
    const items = studio ? ui.signals : ui.makerSteps;
    const active = phase === 3 && index < items.length - 1 ? index + 1 : index;
    const showLink = phase === 3 && index >= 2;
    if (!compact && !showLink) return null;
    return (
      <div className={styles.box}>
        {compact ? (
          <>
            <p className={styles.tag}>{studio ? ui.signal : ui.creatorPath}</p>
            <ol className={styles.path} aria-label={studio ? ui.signal : ui.creatorPath}>
              {items.map((item, itemIndex) =>
                <li key={item} aria-current={active === itemIndex ? "step" : undefined}>{item}</li>
              )}
            </ol>
          </>
        ) : null}
        {showLink ? (
          <div className={styles.actions}>
            <Link className={styles.quietLink} href={url(studio ? "pilot" : index === 2 ? "cultural-protocols" : "partners")}>
              {studio ? ui.pilot : index === 2 ? ui.protocols : ui.connect} ↗
            </Link>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <ScrollJourney
      kind={kind}
      locale={locale}
      title={title}
      introLabel={kind === "making" ? ui.documentary : title}
      chapters={chapters}
      overlay={kind === "making" ? <DocumentaryFilmstrip chapters={chapters} locale={locale} /> : <EditorialProductionFlow kind={kind} locale={locale} />}
      renderPanel={panel}
    />
  );
}
