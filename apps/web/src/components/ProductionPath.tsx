import Image from "next/image";
import { conceptLabel } from "@/lib/editorial-art";
import type { Locale } from "@/lib/i18n";
import styles from "./ProductionPath.module.css";

const images = ["l02", "m02", "s03"] as const;
const peaks = [27, 51, 38, 74, 92, 62, 41, 70, 51, 84, 57, 38, 65, 48, 24];
const copy = {
  en: {
    title: "How a live set becomes a lesson",
    steps: [
      { title: "Artist leads the soundcheck", body: "The musician shows how to balance the instrument and voice in the room." },
      { title: "Learner runs the sound desk", body: "With a mentor, a learner sets the levels and records the performance." },
      { title: "Mentawai TV shares the set", body: "The crew edits the recording for the venue station and can use it to teach the next class." },
    ],
  },
  id: {
    title: "Dari pertunjukan langsung ke ruang belajar",
    steps: [
      { title: "Musisi memandu cek suara", body: "Musisi menunjukkan cara menyeimbangkan suara alat musik dan vokal di ruangan." },
      { title: "Peserta belajar mengatur suara", body: "Dengan bimbingan mentor, peserta mengatur level suara dan merekam pertunjukan." },
      { title: "Mentawai TV menayangkan pertunjukan", body: "Kru menyunting rekaman untuk kanal tempat dan dapat menggunakannya sebagai materi kelas berikutnya." },
    ],
  },
};

export function ProductionPath({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  return (
    <figure className={styles.production} data-production-path>
      <figcaption>
        <strong>{labels.title}</strong>
        <span>{conceptLabel(locale)}</span>
      </figcaption>
      <div className={styles.route}>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.current} />
          <div className={styles.capsule} data-production-signal />
        </div>
        <ol className={styles.steps}>
          {labels.steps.map(({ title, body }, index) => (
            <li className={styles.step} key={title}>
              <div className={styles.window}>
                <Image src={`/images/editorial/${images[index]}.webp`} alt="" fill sizes="(max-width: 700px) 85vw, 30vw" />
                {index === 1 ? (
                  <div className={styles.levels} data-sound-levels aria-hidden="true">
                    {peaks.map((peak, i) => <i key={i} style={{ height: `${peak}%` }} />)}
                  </div>
                ) : null}
                {index === 2 ? (
                  <div className={styles.edit} aria-hidden="true"><i /><i /><i /></div>
                ) : null}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
