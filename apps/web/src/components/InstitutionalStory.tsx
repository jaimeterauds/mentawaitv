"use client";

import { useMemo, type CSSProperties } from "react";
import type { Block } from "@/lib/content";
import { pageArt, storyArt } from "@/lib/editorial-art";
import type { Locale } from "@/lib/i18n";
import type { Chapter } from "@/lib/prototype-story";
import { ScrollJourney } from "./ScrollJourney";
import styles from "./InstitutionalStory.module.css";
import panels from "./ScrollJourney.module.css";

const stories = {
  vision: {
    ids: ["island-voice", "record-the-journey", "build-local-skills", "share-the-stories"],
    en: { steps: ["Island voices", "Record", "Build skills", "Share"], note: "Stories made on the island" },
    id: { steps: ["Suara pulau", "Rekam", "Bangun keterampilan", "Bagikan"], note: "Kisah yang dibuat di pulau" },
  },
  "cultural-protocols": {
    ids: ["before-the-camera", "ask-permission", "agree-the-rights", "review-before-release"],
    en: { steps: ["Consult", "Seek consent", "Agree rights", "Review release"], note: "Release only with agreement" },
    id: { steps: ["Konsultasi", "Minta persetujuan", "Sepakati hak", "Tinjau izin terbit"], note: "Terbit hanya dengan persetujuan" },
  },
  roadmap: {
    ids: ["plan-and-consult", "pilot-programming", "opening-programme", "broaden-coverage", "lasting-archive"],
    en: { steps: ["Plan", "Pilot", "Open", "Expand", "Archive"], note: "Indicative stages · subject to approvals and funding" },
    id: { steps: ["Rencana", "Uji coba", "Pembukaan", "Perluasan", "Arsip"], note: "Tahapan indikatif · bergantung pada persetujuan dan pendanaan" },
  },
  partners: {
    ids: ["work-together", "produce-and-distribute", "train-and-advise", "press-enquiries"],
    en: { steps: ["Work together", "Production", "Skills and culture", "Press"], note: "Partnership and media enquiries", lanes: ["Help make the channel", "Find press resources"] },
    id: { steps: ["Bekerja sama", "Produksi", "Keterampilan dan budaya", "Pers"], note: "Pertanyaan kemitraan dan media", lanes: ["Bantu membangun kanal", "Temukan sumber untuk pers"] },
  },
};

type Kind = keyof typeof stories;
export function isInstitutionalStory(slug: string): slug is Kind {
  return Object.prototype.hasOwnProperty.call(stories, slug);
}

type Detail = { title: string; body?: string };

function buildChapters(kind: Kind, locale: Locale, hero: Detail, blocks: Block[]): Chapter[] {
  const story = stories[kind];
  const [cover, supporting = cover, third = supporting] = pageArt[kind]!;
  const cards = blocks.find(block => block.type === "cards")?.items ?? [];
  const phases = blocks.find(block => block.type === "timeline")?.items ?? [];
  const details: Detail[] = kind === "roadmap" ? phases : [hero, ...(
    kind === "vision" ? [cards[0], cards[3], cards[1]] :
    kind === "cultural-protocols" ? [cards[0], cards[1], cards[5]] :
    [cards[0], cards[4], blocks.find(block => block.type === "split")]
  ).map(detail => detail ?? hero)];
  const pictures = kind === "vision" ? [cover, storyArt.making[0], storyArt.creators[1], supporting] :
    kind === "roadmap" ? [cover, supporting, third, storyArt.studios[1], storyArt.making[0]] :
    kind === "partners" ? [cover, supporting, storyArt.creators[1], storyArt.studios[2]] :
    [cover, supporting, supporting, cover];

  return story.ids.map((id, index) => {
    const detail = details[index] ?? hero;
    const shot = pictures[index];
    const title = index === 0 ? hero.title : detail.title;
    return {
      id, label: story[locale].steps[index], titles: [title, title, title, title],
      detail: index === 0 ? hero.body ?? "" : detail.body ?? "",
      desktop: 75, mobile: 66, mobilePanelAt: .75,
      shots: [shot, shot, shot, shot],
    };
  });
}

export function InstitutionalStory({ kind, locale, title, hero, blocks }: {
  kind: Kind; locale: Locale; title: string; hero: Detail & { eyebrow?: string }; blocks: Block[];
}) {
  const copy = stories[kind][locale];
  const chapters = useMemo(() => buildChapters(kind, locale, hero, blocks), [kind, locale, hero, blocks]);
  const link = locale === "id" ? "Baca selengkapnya" : "Read the details";

  return (
    <ScrollJourney kind={kind} title={title} introLabel={hero.eyebrow} locale={locale} chapters={chapters}
      overlay={
        <div className={styles.track} data-institutional-flow={kind} aria-hidden="true"
          style={{ "--count": copy.steps.length } as CSSProperties}>
          <div className={styles.annotation} data-story-annotation>{copy.note}</div>
          {kind === "vision" ? <div className={styles.rays}><i /><i /><i /></div> : null}
          {kind === "cultural-protocols" ? <div className={styles.gate}><i /><i /><i /></div> : null}
          {kind === "partners" ? (
            <div className={styles.lanes}>
              {stories.partners[locale].lanes.map(lane => <span key={lane}>{lane}</span>)}
            </div>
          ) : null}
          <div className={styles.rail}><div /><span data-story-marker /></div>
          <ol>{copy.steps.map((step, index) => (
            <li key={step} style={{ "--stop": index } as CSSProperties}>{step}</li>
          ))}</ol>
        </div>
      }
      renderPanel={(index, phase, compact) => index === chapters.length - 1 && (compact || phase >= 2)
        ? <a className={panels.action} href="#story-details">{link} ↓</a> : null}
    />
  );
}
