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
const [record, questions, plans, forest, readiness] = storyArt.making;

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
      en: ["The documentary", ["The Making of Mentawai", "An island with much to protect.", "What could development make possible?", "What must it protect?"],
        "Can Mentawai One create more opportunity for people on Siberut while protecting the forests, reefs and ways of life they value? The documentary follows that question through to opening."],
      idCopy: ["Dokumenter", ["The Making of Mentawai", "Banyak yang perlu dijaga di pulau ini.", "Peluang apa yang bisa tercipta?", "Apa yang harus dijaga?"],
        "Bisakah Mentawai One membuka lebih banyak peluang bagi warga Siberut sambil menjaga hutan, terumbu karang, dan cara hidup yang mereka hargai? Dokumenter ini mengikuti pertanyaan itu hingga pembukaan."]
    },
    {
      id: "first-questions", pace: [83, 65], shots: [questions, questions, questions, plans],
      en: ["The island", ["Long before the surf boats arrived.", "Lives shaped by forest and sea.", "The waves drew a new audience.", "Who decides what comes next?"],
        "The series begins with Mentawai communities and their relationship with the land and sea. It follows how surf tourism changed the islands’ profile and what forest loss and pressures on reefs mean for people who live there."],
      idCopy: ["Pulau", ["Jauh sebelum kapal peselancar tiba.", "Kehidupan yang dibentuk hutan dan laut.", "Ombak menarik perhatian dunia.", "Siapa yang menentukan arah selanjutnya?"],
        "Serial ini bermula dari masyarakat Mentawai dan hubungan mereka dengan darat dan laut. Kisahnya menelusuri bagaimana wisata selancar membuat kepulauan ini semakin dikenal, serta dampak hilangnya hutan dan tekanan terhadap terumbu karang bagi warga."]
    },
    {
      id: "plans-and-decisions", pace: [94, 72], shots: still(plans),
      en: ["How it began", ["A visit to Siberut in 2014.", "A scholarship opens a wider question.", "A partnership reshapes the plans in 2024.", "The plans meet the place."],
        "Mentawai One traces its beginnings to Boedi Sentosa’s scholarship visit in 2014 and a partnership formed in 2024. The series follows the choices that came out of those years and the decisions still ahead."],
      idCopy: ["Awal mula", ["Kunjungan ke Siberut pada 2014.", "Beasiswa memunculkan pertanyaan yang lebih luas.", "Kemitraan membentuk ulang rencana pada 2024.", "Rencana bertemu kenyataan di lapangan."],
        "Mentawai One berawal dari kunjungan Boedi Sentosa terkait program beasiswa pada 2014 dan kemitraan yang terbentuk pada 2024. Serial ini mengikuti pilihan yang lahir dari perjalanan itu dan keputusan yang masih harus diambil."]
    },
    {
      id: "getting-ready", pace: [89, 70], shots: [plans, forest, forest, forest],
      en: ["Forest protection", ["A larger park is the long-term goal.", "Start with the forest that stands today.", "Follow the work to restore what was lost.", "What would lasting protection look like?"],
        "Mentawai One aims to help extend Siberut National Park to cover 85% of the island and restore degraded forest. The film will follow how communities shape that work and what is delivered over time."],
      idCopy: ["Perlindungan hutan", ["Memperluas taman nasional adalah tujuan jangka panjang.", "Mulai dari hutan yang masih berdiri.", "Ikuti upaya memulihkan hutan.", "Seperti apa perlindungan yang bertahan lama?"],
        "Mentawai One bertujuan membantu memperluas Taman Nasional Siberut hingga mencakup 85% pulau dan memulihkan hutan yang rusak. Film ini akan mengikuti peran masyarakat dalam membentuk upaya tersebut dan hasilnya dari waktu ke waktu."]
    },
    {
      id: "launch-record", pace: [96, 77], shots: [readiness, readiness, readiness, record],
      en: ["To opening", ["Follow the work through to opening.", "See what gets tested and changed.", "Find out what is ready to open.", "Return to the people who were there at the start."],
        "The film returns to the same people and places through setbacks, fieldwork and preparations to open. At opening, it asks what was delivered and what still needs work."],
      idCopy: ["Menuju pembukaan", ["Ikuti prosesnya hingga pembukaan.", "Lihat apa yang diuji dan diubah.", "Cari tahu apa yang siap dibuka.", "Temui kembali orang-orang yang mengikuti proses ini sejak awal."],
        "Film ini kembali menemui orang-orang dan mengunjungi tempat yang sama selama menghadapi kendala, bekerja di lapangan, dan bersiap untuk pembukaan. Saat pembukaan, film ini menanyakan apa yang sudah terwujud dan apa yang masih perlu dikerjakan."]
    }
  ],
};

export function editorialChapters(kind: EditorialStoryKind, locale: Locale): Chapter[] {
  return beats[kind].map(beat => {
    const [label, titles, detail] = locale === "id" ? beat.idCopy : beat.en;
    return {
      id: beat.id, desktop: beat.pace[0], mobile: beat.pace[1],
      mobilePanelAt: 1.04, shots: beat.shots, label, titles, detail,
    };
  });
}
