import Image from "next/image";
import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import type { Chapter } from "@/lib/prototype-story";
import styles from "./DocumentaryMotion.module.css";

const labels = {
  en: { reel: "Planned field record", beats: ["First look", "Forest and sea", "2014–2024", "Forest protection", "Return at opening"] },
  id: { reel: "Rencana catatan lapangan", beats: ["Pandangan pertama", "Hutan dan laut", "2014–2024", "Perlindungan hutan", "Kembali saat pembukaan"] },
};

export function DocumentaryFilmstrip({ locale, chapters }: { locale: Locale; chapters: Chapter[] }) {
  const copy = labels[locale];
  const selects = [0, 0, 0, 1, 3] as const;
  return (
    <div className={styles.filmstrip} aria-hidden="true" data-documentary-filmstrip style={{ "--film-frames": chapters.length } as CSSProperties}>
      <div className={styles.reelLabel}>{copy.reel}</div>
      <div className={styles.gate}>
        <ol className={styles.film} data-documentary-film>
          {chapters.map((chapter, index) => {
            const asset = chapter.shots[selects[index]];
            return (
              <li key={chapter.id} data-film-frame={chapter.id}>
                <div className={styles.frame}>
                  <Image src={asset.src} alt="" fill loading="eager" sizes="(max-width: 1023px) 30vw, 235px" style={{ objectPosition: asset.focus }} />
                </div>
                <span>{copy.beats[index]}</span>
              </li>
            );
          })}
        </ol>
        <div className={styles.focus} />
      </div>
    </div>
  );
}
