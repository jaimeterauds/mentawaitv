import Link from "next/link";
import { localisedPath, type Locale } from "@/lib/i18n";
import { EditorialScrollStory } from "./EditorialScrollStory";

const copy = {
  en: {
    record: "The field record",
    note: "The documentary follows Mentawai One through launch. This is the proposed editorial order for the films and dated field notes, which will be added after recording and clearance.",
    format: [
      ["Early visits", "Dated notes on questions, contributions and commitments from the first field visits."],
      ["Decisions", "A record of the options, the decision and the evidence or feedback that shaped it."],
      ["Work on the ground", "Documented progress alongside clearly marked plans and proposals."],
      ["Preparation to open", "Records of readiness, testing and rehearsals as they are filmed."],
      ["Launch", "Opening coverage after filming, verification and clearance."]
    ],
    mediaTerms: "Published records will include a filming date, appropriate location and contributor credits. Cultural material requires agreement from the people it belongs to.",
    programming: "Explore the rest of the programming",
  },
  id: {
    record: "Catatan lapangan",
    note: "Dokumenter mengikuti Mentawai One hingga peluncuran. Berikut urutan editorial untuk film dan catatan lapangan bertanggal yang akan ditambahkan setelah direkam dan disetujui.",
    format: [
      ["Kunjungan awal", "Catatan bertanggal tentang pertanyaan, masukan, dan komitmen dari kunjungan lapangan pertama."],
      ["Keputusan", "Rekam pilihan, keputusan, serta bukti atau masukan yang membentuknya."],
      ["Pekerjaan di lapangan", "Perkembangan yang didokumentasikan, bersama rencana dan usulan yang diberi label jelas."],
      ["Persiapan pembukaan", "Catatan kesiapan, pengujian, dan latihan seiring kegiatan tersebut direkam."],
      ["Peluncuran", "Liputan pembukaan setelah perekaman, verifikasi, dan persetujuan."]
    ],
    mediaTerms: "Catatan yang diterbitkan akan memuat tanggal perekaman, lokasi yang boleh disebutkan, dan kredit kontributor. Materi budaya memerlukan persetujuan dari orang-orang yang memilikinya.",
    programming: "Jelajahi program lainnya",
  },
};

export function MakingDocumentary({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <article data-documentary>
      <EditorialScrollStory kind="making" locale={locale} title="The Making of Mentawai" />
      <section className="section" id="documentary-chapters" style={{ scrollMarginTop: "var(--tv-header-height)" }}>
        <div className="heading"><h2>{text.record}</h2><p className="lede">{text.note}</p></div>
        <ol className="timeline">
          {text.format.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
        </ol>
        <div className="prose" style={{ marginTop: "1.4rem" }}>
          <p>{text.mediaTerms}</p>
          <Link href={localisedPath(locale, "programming")} className="text-link">{text.programming} ↗</Link>
        </div>
      </section>
    </article>
  );
}
