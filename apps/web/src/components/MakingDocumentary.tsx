import Link from "next/link";
import type { CSSProperties } from "react";
import { localisedPath, type Locale } from "@/lib/i18n";
import { EditorialScrollStory } from "./EditorialScrollStory";
import styles from "./DocumentaryMotion.module.css";

const parkCoverage = 47.3;
const parkGoal = 85;

const copy = {
  en: {
    conservation: "What protection would mean for Siberut",
    conservationBody: "For communities on Siberut, the forest is tied to food, water, livelihoods and ways of life. The documentary will follow how residents want the forest protected, how conservation is funded, and what happens as work on the ground begins.",
    parkToday: "Siberut National Park today, approximately 190,500 hectares",
    parkGoal: "Mentawai One’s long-term target for national park coverage",
    parkSource: "Siberut National Park profile",
    goalSource: "Mentawai One’s conservation goal",
    record: "The field record",
    note: "Mentawai TV is the documentary’s first home. Films and dated field notes will be added as they are recorded, verified and cleared for release.",
    format: [
      ["Mentawai before the project", "Island history, the rise of surf tourism and how changes to forests and reefs are experienced by people who live here."],
      ["Where the idea began", "The 2014 scholarship visit, the partnership formed in 2024, and the choices that shaped the plans."],
      ["What changes on the ground", "Dated visits that show what is proposed, what has been approved and what work has taken place."],
      ["Preparing to open", "The tests, setbacks and decisions that shape what can open."],
      ["The first opening", "A return to the people and places from the start to see what has changed and what remains to be done."]
    ],
    mediaTerms: "Published records will include a filming date, appropriate location and contributor credits. Cultural material requires agreement from the people it belongs to.",
    programming: "Explore the rest of the programming",
  },
  id: {
    conservation: "Apa arti perlindungan bagi Siberut?",
    conservationBody: "Bagi masyarakat Siberut, hutan berkaitan erat dengan pangan, air, mata pencaharian, dan cara hidup. Dokumenter ini akan mengikuti bagaimana warga ingin hutannya dilindungi, bagaimana konservasi didanai, dan apa yang terjadi saat pekerjaan di lapangan dimulai.",
    parkToday: "Cakupan Taman Nasional Siberut saat ini, sekitar 190.500 hektare",
    parkGoal: "Target jangka panjang Mentawai One untuk cakupan taman nasional",
    parkSource: "Profil Taman Nasional Siberut",
    goalSource: "Tujuan konservasi Mentawai One",
    record: "Catatan lapangan",
    note: "Dokumenter ini pertama kali diperkenalkan melalui Mentawai TV. Film dan catatan lapangan bertanggal akan ditambahkan setelah direkam, diverifikasi, dan disetujui untuk diterbitkan.",
    format: [
      ["Mentawai sebelum proyek ini", "Sejarah kepulauan, perkembangan wisata selancar, serta bagaimana warga mengalami perubahan pada hutan dan terumbu karang."],
      ["Dari mana gagasan ini bermula", "Kunjungan terkait beasiswa pada 2014, kemitraan yang terbentuk pada 2024, dan pilihan-pilihan yang membentuk rencana."],
      ["Perubahan di lapangan", "Kunjungan bertanggal yang menunjukkan apa yang diusulkan, apa yang disetujui, dan pekerjaan apa yang sudah dilakukan."],
      ["Bersiap untuk pembukaan", "Pengujian, kendala, dan keputusan yang menentukan apa saja yang siap dibuka."],
      ["Pembukaan pertama", "Kembali menemui orang-orang dan mengunjungi tempat yang sama untuk melihat apa yang sudah berubah dan apa yang masih perlu dikerjakan."]
    ],
    mediaTerms: "Catatan yang diterbitkan akan memuat tanggal perekaman, lokasi yang boleh disebutkan, dan kredit kontributor. Materi budaya memerlukan persetujuan dari orang-orang yang memilikinya.",
    programming: "Jelajahi program lainnya",
  },
};

export function MakingDocumentary({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const format = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-GB");
  return (
    <article data-documentary>
      <EditorialScrollStory kind="making" locale={locale} title="The Making of Mentawai" />
      <section className="section split" id="conservation-goal" style={{ scrollMarginTop: "var(--tv-header-height)" }}>
        <div className="prose">
          <h2>{text.conservation}</h2>
          <p className="lede">{text.conservationBody}</p>
        </div>
        <div className="facts">
          <dl className="stats">
            <div>
              <dt>{text.parkToday}</dt>
              <dd>{format.format(parkCoverage)}%</dd>
            </div>
            <div>
              <dt>{text.parkGoal}</dt>
              <dd>{format.format(parkGoal)}%</dd>
            </div>
          </dl>
          <div className={styles.parkScale} data-park-scale aria-hidden="true" style={{ "--park-covered": parkCoverage + "%", "--park-extension": parkGoal - parkCoverage + "%" } as CSSProperties}>
            <span className={styles.parkNow} />
            <span className={styles.parkExtension} data-park-extension />
          </div>
          <p style={{ margin: "1rem 0 0" }}>
            <a className="text-link" href="https://ksdae.kehutanan.go.id/kawasan-konservasi/100241003/">{text.parkSource} ↗</a>
            {" · "}
            <a className="text-link" href="https://www.mentawai.one/impact/conservation">{text.goalSource} ↗</a>
          </p>
        </div>
      </section>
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
