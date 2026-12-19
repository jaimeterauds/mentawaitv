import { storyArt } from "./editorial-art";
import type { Locale } from "./i18n";
import type { Chapter, Shot } from "./prototype-story";

export type EditorialStoryKind = keyof typeof storyArt;
type LocalBeat = [label: string, titles: Chapter["titles"], detail: string];
type Beat = {
  id: string;
  pace: [desktop: number, mobile: number];
  shots: Chapter["shots"];
  en: LocalBeat;
  idCopy: LocalBeat;
};

const still = (image: Shot): Chapter["shots"] => [image, image, image, image];
const [stage, microphone, replay] = storyArt["live-events"];
const [desk, feed, editor] = storyArt.studios;
const [maker, mentor, screening] = storyArt.creators;
const [record, questions, plans, readiness] = storyArt.making;

const beats: Record<EditorialStoryKind, Beat[]> = {
  "live-events": [
    {
      id: "before-the-set", pace: [86, 67], shots: [stage, stage, stage, microphone],
      en: ["The room", ["There is a place in the room.", "The doors are about to open.", "Find the set you want to hear.", "Before the first note."],
        "The island guide would connect the audience with the venue before showtime, with an example time, the room and how to attend."],
      idCopy: ["Ruang pertunjukan", ["Ada tempat untuk Anda di ruangan ini.", "Pintu sebentar lagi dibuka.", "Temukan pertunjukan yang ingin Anda dengar.", "Sebelum nada pertama."],
        "Panduan pulau akan menghubungkan penonton dengan tempat pertunjukan sebelum acara, dengan contoh waktu, lokasi, dan cara hadir."]
    },
    {
      id: "soundcheck", pace: [84, 66], shots: [microphone, microphone, microphone, stage],
      en: ["Soundcheck", ["Check the microphone.", "Listen from the room.", "Listen from the stream.", "The set is ready."],
        "The crew checks the venue mix and the separate recording. The pilot would use local capture so a set can be reviewed and released where the artist agrees."],
      idCopy: ["Pemeriksaan suara", ["Periksa mikrofonnya.", "Dengarkan dari ruangan.", "Dengarkan dari siaran.", "Pertunjukan siap dimulai."],
        "Kru memeriksa suara ruangan dan rekaman terpisah. Dalam uji coba, perekaman di lokasi membantu tim meninjau dan menerbitkan pertunjukan dengan persetujuan artis."]
    },
    {
      id: "through-the-camera", pace: [96, 75], shots: [stage, stage, { ...stage, inset: replay }, replay],
      en: ["The live set", ["The room goes quiet.", "The first note carries.", "The set reaches another screen.", "The night can be shared."],
        "In the pilot example the island channel would carry the featured opening. The participating venue’s station would offer its full streams and agreed replays."],
      idCopy: ["Siaran langsung", ["Ruangan mulai hening.", "Nada pertama terdengar.", "Pertunjukan sampai ke layar lain.", "Malam ini bisa dibagikan."],
        "Dalam contoh uji coba, kanal pulau menayangkan pembuka pilihan. Kanal tempat peserta menyediakan siaran lengkap dan tayangan ulang yang disetujui."]
    },
    {
      id: "event-replay", pace: [86, 69], shots: still(replay),
      en: ["The replay", ["The crowd goes home.", "The crew reviews the recording.", "The artist clears the replay.", "Come back to the set."],
        "Replays extend an evening when the artist and venue have agreed to release it. The event calendar describes the formats Mentawai TV plans to cover."],
      idCopy: ["Tayangan ulang", ["Penonton pulang.", "Kru meninjau rekaman.", "Artis menyetujui tayangan ulang.", "Saksikan kembali pertunjukannya."],
        "Tayangan ulang memperpanjang pengalaman malam itu setelah artis dan pengelola menyetujui penayangan. Kalender acara menjelaskan format liputan yang direncanakan Mentawai TV."]
    }
  ],
  studios: [
    {
      id: "production-desk", pace: [86, 68], shots: [desk, desk, feed, feed],
      en: ["Sound at the source", ["From stage to screen.", "Start at the stage microphone.", "Take a feed from the house desk.", "Record a dedicated mix."],
        "The proposed studio connects local rooms to the channel. Follow the planned path of a performance from the sound source to delivery."],
      idCopy: ["Suara dari sumbernya", ["Dari panggung ke layar.", "Mulai dari mikrofon panggung.", "Ambil sinyal dari meja suara.", "Rekam campuran khusus."],
        "Studio yang direncanakan menghubungkan tempat pertunjukan dengan kanal. Ikuti perjalanan sebuah pertunjukan dari sumber suara hingga sampai ke penonton."]
    },
    {
      id: "capture", pace: [90, 71], shots: [feed, feed, { ...feed, inset: desk }, editor],
      en: ["Capture and mix", ["Capture both sound and picture.", "Frame the room from two positions.", "Keep a local recording.", "Send the stream from the venue."],
        "A shared producer would coordinate cameras, a dedicated audio mix and a local backup for the pilot. That recording gives the team a way to recover an agreed replay."],
      idCopy: ["Perekaman", ["Rekam suara dan gambar.", "Ambil gambar dari dua posisi.", "Simpan rekaman di lokasi.", "Kirim siaran dari tempat acara."],
        "Produser bersama akan mengoordinasikan kamera, campuran audio khusus, dan cadangan lokal. Rekaman cadangan memungkinkan tayangan ulang yang disetujui tetap disiapkan."]
    },
    {
      id: "edit-and-credit", pace: [88, 68], shots: still(editor),
      en: ["Edit and credit", ["Bring the recording into the edit.", "Review the sound and pictures.", "Check permission and credits.", "Prepare the approved version."],
        "The edit is also an editorial review. Contributors and rights must be recorded clearly, and proposed releases checked before a film or replay is published."],
      idCopy: ["Sunting dan beri kredit", ["Bawa rekaman ke ruang penyuntingan.", "Tinjau suara dan gambar.", "Periksa izin dan kredit.", "Siapkan versi yang disetujui."],
        "Penyuntingan juga merupakan peninjauan editorial. Kontributor dan haknya perlu dicatat dan rencana penerbitan diperiksa sebelum film atau tayangan ulang diterbitkan."]
    },
    {
      id: "delivery", pace: [86, 67], shots: still(editor),
      en: ["Deliver", ["Send the programme to the viewer.", "Deliver the live signal.", "Index the approved replay.", "One production, several ways to watch."],
        "The planned channel would deliver live and on-demand programmes. The island guide and venue stations give people a place to find the work again."],
      idCopy: ["Distribusi", ["Kirim program kepada penonton.", "Sampaikan sinyal siaran langsung.", "Masukkan tayangan ulang yang disetujui ke katalog.", "Satu produksi, beberapa cara menonton."],
        "Kanal yang direncanakan akan menyediakan program langsung dan sesuai permintaan. Panduan pulau serta kanal tempat membantu penonton menemukan kembali karya itu."]
    }
  ],
  creators: [
    {
      id: "start-with-an-idea", pace: [85, 66], shots: [maker, maker, maker, mentor],
      en: ["An idea", ["The island has its own makers.", "An idea starts close to home.", "Find the people to make it with.", "Bring the idea into the room."],
        "The creator pathway begins with an idea someone wants to share. It would offer practical ways to learn, make and release work on the island."],
      idCopy: ["Gagasan", ["Pulau ini punya para kreatornya sendiri.", "Gagasan bermula dari sekitar kita.", "Temukan orang untuk berkarya bersama.", "Bawa gagasan ke ruang kerja."],
        "Jalur kreator dimulai dari gagasan yang ingin dibagikan. Program ini direncanakan memberi ruang praktis untuk belajar, berkarya, dan merilis karya di pulau."]
    },
    {
      id: "learn-the-craft", pace: [90, 71], shots: still(mentor),
      en: ["Learn the craft", ["Put a camera in someone’s hands.", "Learn from the people doing the work.", "Try, review and try again.", "Make the first short recording."],
        "Mentorship would focus on practical work, from handling sound and cameras to editing and working responsibly with contributors."],
      idCopy: ["Belajar keterampilan", ["Serahkan kamera kepada calon kreator.", "Belajar dari orang yang menjalani pekerjaannya.", "Coba, tinjau, lalu coba lagi.", "Buat rekaman pendek pertama."],
        "Pendampingan berfokus pada praktik, mulai dari suara dan kamera hingga penyuntingan dan kerja yang bertanggung jawab bersama kontributor."]
    },
    {
      id: "make-the-work", pace: [91, 71], shots: [mentor, mentor, { ...mentor, inset: maker }, screening],
      en: ["Make the work", ["Work with your contributors.", "Agree what can be recorded.", "Make the film, performance or programme.", "Bring a version back for review."],
        "A creator needs a clear brief, time with collaborators and permission for the material they use. The process keeps contributors and credit visible."],
      idCopy: ["Berkarya", ["Bekerja bersama kontributor.", "Sepakati apa yang boleh direkam.", "Buat film, pertunjukan, atau programnya.", "Bawa kembali hasilnya untuk ditinjau."],
        "Kreator perlu arahan yang jelas, waktu bersama rekan, dan izin atas materi yang dipakai. Prosesnya menjaga peran kontributor dan kredit tetap terlihat."]
    },
    {
      id: "release-and-credit", pace: [88, 70], shots: still(screening),
      en: ["Release", ["Share the finished work.", "Screen the programme with its audience.", "Publish with agreed credit and rights.", "Give the next idea a place to start."],
        "Mentawai TV would give work a route to viewers through events, programmes and on-demand releases, with rights and credits agreed before publication."],
      idCopy: ["Rilis", ["Bagikan karya yang selesai.", "Putar program bersama penontonnya.", "Terbitkan dengan kredit dan hak yang disepakati.", "Beri ruang bagi gagasan berikutnya."],
        "Mentawai TV direncanakan membawa karya kepada penonton lewat acara, program, dan tayangan sesuai permintaan, dengan hak serta kredit disepakati sebelum terbit."]
    }
  ],
  making: [
    {
      id: "documentary-opening", pace: [89, 68], shots: [record, record, record, questions],
      en: ["The documentary", ["The Making of Mentawai", "A record from the beginning.", "Follow the development to launch.", "Start with the first questions."],
        "An in-development documentary about the people and decisions shaping Mentawai One. The film follows the work through to launch."],
      idCopy: ["Dokumenter", ["The Making of Mentawai", "Catatan sejak awal.", "Ikuti pembangunan hingga peluncuran.", "Mulai dari pertanyaan pertama."],
        "Dokumenter dalam pengembangan tentang orang-orang dan keputusan yang membentuk Mentawai One. Film ini mengikuti pekerjaannya hingga peluncuran."]
    },
    {
      id: "first-questions", pace: [83, 65], shots: [questions, questions, questions, plans],
      en: ["First questions", ["Begin by listening.", "Record the questions people raise.", "Follow what is still open.", "Bring those questions into the decisions."],
        "Early conversations and visits shape what the documentary should follow. The chapter would use dated, permission-cleared field records."],
      idCopy: ["Pertanyaan awal", ["Mulai dengan mendengarkan.", "Catat pertanyaan yang diajukan.", "Ikuti hal yang masih terbuka.", "Bawa pertanyaan itu ke proses pengambilan keputusan."],
        "Percakapan dan kunjungan awal membentuk arah dokumenter. Bab ini akan memakai catatan lapangan bertanggal yang telah mendapat izin."]
    },
    {
      id: "plans-and-decisions", pace: [94, 72], shots: still(plans),
      en: ["Decisions and work", ["A plan meets the place.", "Compare the options.", "Return to the same places as work unfolds.", "Record what changed and why."],
        "Pair dated observations with clearly identified drawings. The record distinguishes proposed work, actual milestones and decisions that remain open."],
      idCopy: ["Keputusan dan pekerjaan", ["Rencana bertemu kondisi di lapangan.", "Bandingkan pilihannya.", "Kembali ke tempat yang sama seiring pekerjaan berjalan.", "Catat perubahan dan alasannya."],
        "Pasangkan pengamatan bertanggal dengan gambar rencana berlabel. Catatan membedakan usulan pekerjaan, capaian yang terjadi, dan keputusan yang masih terbuka."]
    },
    {
      id: "getting-ready", pace: [89, 70], shots: [plans, readiness, readiness, readiness],
      en: ["Readiness", ["Readiness is work of its own.", "Follow testing and rehearsals.", "Show the people doing the checks.", "Carry the record toward opening."],
        "A readiness chapter would document the work of testing, commissioning and rehearsing as those events are filmed and cleared."],
      idCopy: ["Kesiapan", ["Kesiapan memerlukan pekerjaan tersendiri.", "Ikuti pengujian dan latihan.", "Perlihatkan orang yang melakukan pemeriksaan.", "Lanjutkan catatan menuju pembukaan."],
        "Bab kesiapan akan mendokumentasikan pengujian, persiapan operasional, dan latihan setelah kegiatan tersebut direkam dan mendapat izin."]
    },
    {
      id: "launch-record", pace: [86, 64], shots: still(readiness),
      en: ["Launch", ["Follow the journey through to launch.", "Record what was ready to open.", "Hear how people experienced it.", "Add the opening chapter to the record."],
        "The launch chapter joins the documentary once opening has happened and the footage is verified. Field notes and films will carry dates and appropriate credits."],
      idCopy: ["Peluncuran", ["Ikuti perjalanan hingga peluncuran.", "Catat apa yang siap dibuka.", "Dengarkan pengalaman orang-orang.", "Tambahkan bab pembukaan ke catatan."],
        "Bab peluncuran akan ditambahkan setelah pembukaan berlangsung dan rekaman terverifikasi. Film dan catatan lapangan akan memuat tanggal dan kredit yang sesuai."]
    }
  ],
};

export function editorialChapters(kind: EditorialStoryKind, locale: Locale): Chapter[] {
  return beats[kind].map(beat => {
    const [label, titles, detail] = locale === "id" ? beat.idCopy : beat.en;
    return {
      id: beat.id, desktop: beat.pace[0], mobile: beat.pace[1],
      mobilePanelAt: 0.63, shots: beat.shots, label, titles, detail,
    };
  });
}
