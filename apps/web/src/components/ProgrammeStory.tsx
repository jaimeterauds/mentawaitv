"use client";

import Image from "next/image";
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { programmeCovers, strandArt, storyArt } from "@/lib/editorial-art";
import type { Locale } from "@/lib/i18n";
import type { Chapter } from "@/lib/prototype-story";
import { ScrollJourney } from "./ScrollJourney";
import film from "./DocumentaryMotion.module.css";
import styles from "./ScrollJourney.module.css";

type Beat = [id: string, label: string, title: string, detail: string];
type Script = { note: string; beats: [Beat, Beat, Beat, Beat] };
const stories = {
  "indigenous-stories": {
    en: { note: "Community-led · release by agreement", beats: [
      ["choose", "Choose the story", "Begin with the people who hold the story.", "Community advisers would help decide which stories to tell, who should tell them and what should stay private."],
      ["agree", "Agree the terms", "Ask before turning on the camera.", "Agree what may be recorded and how it may be used. Contributors choose how they are named and credited."],
      ["record", "Record together", "Make the record with its tellers.", "The planned formats include oral histories, portraits and films about craft and making."],
      ["review", "Review together", "Bring the story back before release.", "Review the cut with the people it belongs to. Publication depends on agreement and the terms for sharing any benefits."],
    ] },
    id: { note: "Dipimpin komunitas · terbit dengan persetujuan", beats: [
      ["choose", "Pilih kisah", "Mulai bersama orang-orang pemilik kisah.", "Penasihat komunitas akan membantu memilih kisah, menentukan siapa yang menuturkannya, dan menjaga hal yang bersifat pribadi."],
      ["agree", "Sepakati ketentuan", "Minta izin sebelum menyalakan kamera.", "Sepakati apa yang boleh direkam dan bagaimana rekaman boleh digunakan. Kontributor menentukan cara nama dan kredit mereka dicantumkan."],
      ["record", "Rekam bersama", "Buat rekaman bersama penutur kisah.", "Format yang direncanakan meliputi sejarah lisan, potret dokumenter, dan film tentang keterampilan serta proses berkarya."],
      ["review", "Tinjau bersama", "Bawa kembali hasilnya sebelum terbit.", "Tinjau hasil suntingan bersama pemilik kisah. Penerbitan bergantung pada persetujuan dan kesepakatan tentang pembagian manfaat."],
    ] },
  },
  surf: {
    en: { note: "From the break to the people behind it", beats: [
      ["read-the-break", "Read the break", "Watch the water before the first ride.", "The shape of the wave sets the scene for a film about the people who know the break."],
      ["meet-the-crew", "Meet the crew", "Follow the surfers, guides and boat crews.", "Local profiles would show the experience and work behind a day on the water."],
      ["cover-the-event", "Cover the event", "Bring the day’s action to the screen.", "Planned event coverage ranges from livestreams and highlights to coaching and safety stories."],
      ["return-to-shore", "Return to shore", "Follow the story beyond the ride.", "Documentaries would return to the people and places that shape Mentawai surf culture."],
    ] },
    id: { note: "Dari ombak ke orang-orang di baliknya", beats: [
      ["read-the-break", "Baca ombak", "Amati laut sebelum meluncur.", "Bentuk ombak membuka kisah tentang orang-orang yang mengenal lokasi selancar itu."],
      ["meet-the-crew", "Temui kru", "Ikuti peselancar, pemandu, dan awak kapal.", "Profil warga lokal akan menunjukkan pengalaman dan pekerjaan di balik satu hari di laut."],
      ["cover-the-event", "Liput acara", "Bawa aksi hari itu ke layar.", "Liputan yang direncanakan mencakup siaran langsung, cuplikan, serta kisah tentang pelatihan dan keselamatan."],
      ["return-to-shore", "Kembali ke pantai", "Ikuti kisah setelah meluncur.", "Dokumenter akan kembali kepada orang-orang dan tempat yang membentuk budaya selancar Mentawai."],
    ] },
  },
  food: {
    en: { note: "Follow an ingredient from source to table", beats: [
      ["source", "Find the source", "Begin where the ingredient comes from.", "Follow growers and fishers to see where the ingredients used by island kitchens come from."],
      ["prepare", "Prepare it", "Watch the work in the kitchen.", "Cooking films would follow the decisions and techniques shared by cooks and culinary students."],
      ["serve", "Serve it", "Bring the dish to the table.", "Festival coverage and food films would give audiences a way to discover the people cooking on the island."],
      ["credit-the-source", "Credit the source", "Return to the people behind the dish.", "The finished story would keep producers and holders of food knowledge visible."],
    ] },
    id: { note: "Ikuti satu bahan dari sumber ke meja", beats: [
      ["source", "Temukan sumber", "Mulai dari tempat bahan itu berasal.", "Ikuti petani dan nelayan untuk melihat asal bahan yang dipakai di dapur pulau."],
      ["prepare", "Siapkan bahan", "Lihat prosesnya di dapur.", "Film memasak akan mengikuti pilihan dan teknik yang dibagikan juru masak dan siswa kuliner."],
      ["serve", "Sajikan", "Bawa hidangan ke meja.", "Liputan festival dan film kuliner akan memperkenalkan penonton kepada orang-orang yang memasak di pulau."],
      ["credit-the-source", "Beri kredit", "Kembali kepada orang-orang di balik hidangan.", "Kisah yang selesai tetap menampilkan produsen dan pemilik pengetahuan kuliner."],
    ] },
  },
  conservation: {
    en: { note: "Revisit the same place to see what changes", beats: [
      ["habitat", "Establish the place", "Start with the habitat in context.", "A field story starts with the forest or reef and the communities who care for it."],
      ["observe", "Observe", "Follow the work behind an observation.", "The planned field diaries would show what researchers and local partners are observing and how they record it."],
      ["follow-the-work", "Follow the work", "See protection and restoration on the ground.", "Films would follow what is proposed and what happens in the field as conservation work progresses."],
      ["revisit", "Revisit", "Return to the same place.", "A later visit would show what has changed and what still needs work."],
    ] },
    id: { note: "Kunjungi kembali tempat yang sama untuk melihat perubahan", beats: [
      ["habitat", "Kenali habitat", "Mulai dari habitat dan lingkungan sekitarnya.", "Kisah lapangan bermula dari hutan atau terumbu serta komunitas yang menjaganya."],
      ["observe", "Amati", "Ikuti pekerjaan di balik pengamatan.", "Catatan lapangan yang direncanakan akan menunjukkan apa yang diamati peneliti dan mitra lokal serta cara mereka mencatatnya."],
      ["follow-the-work", "Ikuti pekerjaan", "Lihat perlindungan dan pemulihan di lapangan.", "Film akan mengikuti usulan dan apa yang berlangsung di lapangan selama upaya konservasi berjalan."],
      ["revisit", "Kunjungi kembali", "Kembali ke tempat yang sama.", "Kunjungan berikutnya akan memperlihatkan perubahan dan pekerjaan yang masih perlu dilakukan."],
    ] },
  },
  "performing-arts-music": {
    en: { note: "One performance · rehearsal to agreed replay", beats: [
      ["rehearse", "Rehearse", "Begin in the rehearsal room.", "Follow performers as a piece takes shape, from trying it out to preparing it for an audience."],
      ["soundcheck", "Soundcheck", "Hear what the room will hear.", "The crew would prepare the stage and check the sound for both the room and the broadcast."],
      ["perform", "Perform", "Hold the performance as it happens.", "The planned coverage includes concerts, theatre, comedy and dance on the island’s stages."],
      ["replay", "Agreed replay", "Share the work with the artists’ agreement.", "A replay would carry the performance to a wider audience on terms agreed with the artists, including ownership and credit."],
    ] },
    id: { note: "Satu pertunjukan · dari latihan hingga tayangan ulang yang disetujui", beats: [
      ["rehearse", "Latihan", "Mulai di ruang latihan.", "Ikuti para penampil saat karya mulai terbentuk, dari percobaan hingga persiapan untuk penonton."],
      ["soundcheck", "Cek suara", "Dengarkan suara yang akan didengar penonton.", "Kru akan menyiapkan panggung dan memeriksa suara untuk ruangan maupun siaran."],
      ["perform", "Tampil", "Rekam pertunjukan saat berlangsung.", "Liputan yang direncanakan mencakup konser, teater, komedi, dan tari di panggung-panggung pulau."],
      ["replay", "Ulang dengan izin", "Bagikan karya dengan persetujuan artis.", "Tayangan ulang akan memperluas jangkauan pertunjukan sesuai ketentuan yang disepakati bersama artis, termasuk kepemilikan dan kredit."],
    ] },
  },
} satisfies Record<string, Record<Locale, Script>>;

export function ProgrammeStory({ slug, title, tagline, eyebrow, locale }: {
  slug: keyof typeof stories; title: string; tagline: string; eyebrow: ReactNode; locale: Locale;
}) {
  const copy = stories[slug][locale];
  const chapters = useMemo(() => {
    const [first, second] = strandArt[slug]!;
    const third = slug === "indigenous-stories" ? second : programmeCovers[slug] ?? second;
    const last = slug === "performing-arts-music" ? storyArt.creators[2] : first;
    const frames = [first, second, third, last];
    return copy.beats.map(([id, label, headline, detail], index): Chapter => {
      const shot = frames[index];
      return { id, label, desktop: 78, mobile: 68, mobilePanelAt: .75,
        titles: [index === 0 ? title : headline, headline, headline, headline],
        detail: index === 0 ? tagline + " " + detail : detail, shots: [shot, shot, shot, shot] };
    });
  }, [copy, slug, tagline, title]);

  return <ScrollJourney kind="programme" locale={locale} title={title} introLabel={eyebrow} chapters={chapters}
    overlay={
      <div className={film.filmstrip} aria-hidden="true" data-programme-flow={slug} style={{ "--film-frames": chapters.length } as CSSProperties}>
        <div className={film.reelLabel}>{copy.note}</div>
        <div className={film.gate}>
          <ol className={film.film} data-programme-film>
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <div className={film.frame}>
                  <Image src={chapter.shots[0].src} alt="" fill loading="eager" sizes="(max-width: 1023px) 30vw, 235px" style={{ objectPosition: chapter.shots[0].focus }} />
                </div>
                <span>{chapter.label}</span>
              </li>
            ))}
          </ol>
          <div className={film.focus} />
        </div>
      </div>
    }
    renderPanel={(index, phase, compact) => index === chapters.length - 1 && (compact || phase >= 2)
      ? <a className={styles.action} href="#story-details">{locale === "id" ? "Lihat rencana program" : "Explore the planned programmes"} ↓</a> : null}
  />;
}
