import Image from "next/image";
import type { CSSProperties } from "react";
import { storyArt } from "@/lib/editorial-art";
import type { EditorialStoryKind } from "@/lib/editorial-stories";
import type { Locale } from "@/lib/i18n";
import styles from "./EditorialProductionFlow.module.css";

type Kind = Exclude<EditorialStoryKind, "making">;

const copy = {
  en: {
    "live-events": ["Find the set", "Soundcheck", "Free opening", "Agreed replay"],
    studios: ["House audio", "Capture", "Edit and clear", "Release"],
    creators: ["Develop an idea", "Learn the craft", "Make and review", "Share the work"],
    mix: "Broadcast mix", live: "Live feed", master: "Local recording", credits: "Agreed contributor credits",
  },
  id: {
    "live-events": ["Temukan acara", "Cek suara", "Pembuka gratis", "Ulang dengan izin"],
    studios: ["Suara panggung", "Perekaman", "Sunting dan cek izin", "Rilis"],
    creators: ["Kembangkan ide", "Belajar praktik", "Buat dan tinjau", "Bagikan karya"],
    mix: "Campuran siaran", live: "Siaran langsung", master: "Rekaman lokal", credits: "Kredit kontributor yang disepakati",
  },
};

const levels = [24, 43, 31, 65, 44, 87, 62, 92, 69, 41, 63, 38, 72, 50, 75, 60, 87, 46, 34, 66, 45, 27, 50, 22];

export function EditorialProductionFlow({ kind, locale }: { kind: Kind; locale: Locale }) {
  const labels = copy[locale];
  const stage = storyArt["live-events"][0];

  return (
    <div className={styles.flow} data-editorial-flow={kind} aria-hidden="true">
      {kind === "live-events" ? (
        <div className={styles.live}>
          <div className={styles.mixer}>
            <span>{labels.mix}</span>
            <div className={styles.levels} data-event-levels>
              {levels.map((peak, index) => <i key={index} style={{ height: peak + "%" }} />)}
            </div>
          </div>
          <div className={styles.transfer}><span /><i data-event-signal /></div>
          <div className={styles.monitor}>
            <Image src={stage.src} alt="" fill loading="eager" sizes="(max-width: 1023px) 28vw, 245px" data-event-picture />
            <div className={styles.replayBar} data-event-replay><span /></div>
            <i />
          </div>
        </div>
      ) : kind === "studios" ? (
        <div className={styles.studio}>
          <div className={styles.liveBranch} data-live-branch><span /><i /></div>
          <span className={styles.liveOutput}>{labels.live}</span>
          <div className={styles.recordStem} />
          <div className={styles.recording} data-studio-recording><i />{labels.master}</div>
        </div>
      ) : (
        <div className={styles.creator}>
          <div className={styles.clips}>
            {storyArt.creators.map((asset, index) => (
              <div key={asset.src} className={styles.clip} style={{ "--clip-index": index } as CSSProperties} data-creator-clip>
                <Image src={asset.src} alt="" fill loading="eager" sizes="(max-width: 1023px) 23vw, 175px" style={{ objectPosition: asset.focus }} />
              </div>
            ))}
          </div>
          <div className={styles.credits} data-creator-credits>{labels.credits}</div>
        </div>
      )}
      <div className={styles.rail}><span /><i data-editorial-playhead /></div>
      <ol className={styles.steps}>
        {labels[kind].map((step, index) => (
          <li key={step} style={{ "--step-index": index } as CSSProperties}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
