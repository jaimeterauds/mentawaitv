import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import styles from "./BroadcastSequence.module.css";

const setImage = "/images/story/listening-room.webp";
const setSizes = "(max-width: 1023px) 43vw, 340px";
const copy = {
  en: {
    flow: "How the pilot would bring a live set to the screen",
    venue: "Live at the venue",
    camera: "Local crew captures picture and sound",
    channel: "Free opening on the island channel",
    replay: "Full set and replay on the venue station",
  },
  id: {
    flow: "Cara uji coba membawa pertunjukan langsung ke layar",
    venue: "Pertunjukan langsung di lokasi",
    camera: "Kru lokal merekam gambar dan suara",
    channel: "Bagian pembuka gratis di kanal pulau",
    replay: "Siaran lengkap dan tayangan ulang di kanal tempat",
  },
};

export function BroadcastSequence({ locale, active }: { locale: Locale; active: boolean }) {
  const labels = copy[locale];
  return (
    <figure className={styles.sequence} data-broadcast-sequence aria-hidden={!active}>
      <figcaption className={styles.sr}>{labels.flow}</figcaption>
      <div className={styles.deck} aria-hidden="true">
        <div className={styles.cable}>
          <div className={styles.illuminated} />
          <div className={styles.signal} data-broadcast-signal />
        </div>
        <div className={styles.camera} data-broadcast-camera>
          <div className={styles.housing} />
          <div className={styles.viewfinder} data-broadcast-viewfinder>
            <Image src={setImage} alt="" fill loading="eager" sizes={setSizes} className={styles.picture} />
            <div className={styles.frame} />
            <div className={styles.recording} />
          </div>
          <span className={styles.venue}>{labels.venue}</span>
          <span className={styles.capture}>{labels.camera}</span>
        </div>
        <div className={styles.receiver}>
          <div className={styles.screen}>
            <div className={styles.feed} data-broadcast-feed>
              <Image src={setImage} alt="" fill loading="eager" sizes={setSizes} className={styles.picture} />
            </div>
          </div>
          <div className={styles.receivingLabels}>
            <span className={styles.channel}>{labels.channel}</span>
            <span className={styles.replay}>{labels.replay}</span>
          </div>
        </div>
      </div>
      <ol className={styles.sr}>
        <li>{labels.venue}</li>
        <li>{labels.camera}</li>
        <li>{labels.channel}</li>
        <li>{labels.replay}</li>
      </ol>
    </figure>
  );
}

export function BroadcastSummary({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  return <p className={styles.summary}>{labels.camera}. {labels.channel}. {labels.replay}.</p>;
}
