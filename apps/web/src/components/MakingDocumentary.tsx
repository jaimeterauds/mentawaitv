import Image from "next/image";
import Link from "next/link";
import { localisedPath, type Locale } from "@/lib/i18n";
import { makingImage } from "@/lib/prototype-story";
import styles from "./MakingDocumentary.module.css";

const copy = {
  en: {
    status: "Documentary in development",
    intro: "Follow the people and decisions shaping Mentawai One, from the first conversations through to launch.",
    image: "Concept image",
    explore: "Explore the documentary chapters",
    chapters: "From first questions to opening day",
    chapterNote: "The working outline follows the development as it unfolds. Film and dated field notes will be added as material is recorded and cleared.",
    beats: [
      ["The first questions", "Begin with early visits and conversations. Hear the questions people raised, the commitments they asked for, and what was still unresolved."],
      ["Decisions that shape the place", "Show how options were considered, who was involved, and what changed when new evidence or feedback came in."],
      ["From plans to the ground", "Return to the same places to document the work. Put dated field records alongside clearly identified plans and proposals."],
      ["Getting ready to open", "Follow the people testing services, rehearsing operations and making the decisions that determine readiness."],
      ["Launch", "Carry the documentary through to opening day. Record what is ready, what people experience, and what work continues."]
    ],
    record: "The field record",
    recordNote: "Films and short field notes will carry the recording date, appropriate location and contributor credits. Cultural material is subject to approval from the people it belongs to.",
    programming: "Explore Mentawai TV programming",
  },
  id: {
    status: "Dokumenter dalam pengembangan",
    intro: "Ikuti orang-orang dan keputusan yang membentuk Mentawai One, dari percakapan pertama hingga peluncuran.",
    image: "Ilustrasi konsep",
    explore: "Jelajahi bab dokumenter",
    chapters: "Dari pertanyaan pertama hingga hari pembukaan",
    chapterNote: "Rancangan bab mengikuti perkembangan proyek. Film dan catatan lapangan bertanggal akan ditambahkan setelah materi direkam dan disetujui.",
    beats: [
      ["Pertanyaan pertama", "Mulai dari kunjungan dan percakapan awal. Dengarkan pertanyaan yang diajukan, komitmen yang diminta, dan hal-hal yang masih terbuka."],
      ["Keputusan yang membentuk tempat", "Perlihatkan pilihan yang dipertimbangkan, siapa yang terlibat, dan apa yang berubah ketika ada bukti atau masukan baru."],
      ["Dari rencana ke lapangan", "Kembali ke lokasi yang sama untuk mendokumentasikan pekerjaan. Tampilkan catatan lapangan bertanggal bersama rencana dan usulan yang diberi label jelas."],
      ["Persiapan pembukaan", "Ikuti orang-orang yang menguji layanan, berlatih menjalankan kegiatan, dan mengambil keputusan tentang kesiapan pembukaan."],
      ["Peluncuran", "Ikuti perjalanan sampai hari pembukaan. Catat apa yang siap, apa yang dialami pengunjung, dan pekerjaan yang masih berlanjut."]
    ],
    record: "Catatan lapangan",
    recordNote: "Film dan catatan lapangan singkat akan memuat tanggal perekaman, lokasi yang boleh disebutkan, dan kredit kontributor. Materi budaya memerlukan persetujuan dari orang-orang yang memilikinya.",
    programming: "Jelajahi program Mentawai TV",
  },
};

export function MakingDocumentary({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <article data-documentary className={styles.documentary}>
      <header className={styles.hero}>
        <Image src={makingImage.src} alt="" fill priority sizes="100vw" className={styles.art} />
        <span className={styles.caption}>{text.image}</span>
        <div className={styles.heroBody}>
          <p className="eyebrow">{text.status}</p>
          <h1>The Making of Mentawai</h1>
          <p className="lede">{text.intro}</p>
          <a className="button" href="#documentary-chapters">{text.explore} ↓</a>
        </div>
      </header>
      <section className="section" id="documentary-chapters">
        <div className="heading"><h2>{text.chapters}</h2><p className="lede">{text.chapterNote}</p></div>
        <ol className={styles.chapters}>
          {text.beats.map(([title,detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
        </ol>
      </section>
      <section className="section">
        <h2>{text.record}</h2>
        <p className="prose">{text.recordNote}</p>
        <Link href={localisedPath(locale, "programming")} className="text-link">{text.programming} ↗</Link>
      </section>
    </article>
  );
}
