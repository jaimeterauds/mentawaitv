import type { Locale } from "./i18n";
import type { Asset } from "./prototype-story";

export type EditorialArt = Asset & {
  placement: string;
  caption: Record<Locale, string>;
  review?: "community" | "field-record";
};

function image(
  placement: string,
  en: string,
  id: string,
  options: { src?: string; focus?: string; mobileFocus?: string; review?: EditorialArt["review"] } = {}
): EditorialArt {
  return {
    placement,
    ...options,
    src: options.src ?? "/images/editorial/" + placement.toLowerCase() + ".webp",
    caption: { en, id },
  };
}

export function conceptLabel(locale: Locale, review?: EditorialArt["review"]) {
  if (review === "community") return locale === "id"
    ? "Ilustrasi konsep · materi publikasi memerlukan persetujuan komunitas"
    : "Concept imagery · publication material requires community approval";
  if (review === "field-record") return locale === "id"
    ? "Ilustrasi konsep · menunggu catatan lapangan terverifikasi"
    : "Concept imagery · verified field material pending";
  return locale === "id" ? "Ilustrasi konsep" : "Concept imagery";
}

const art = {
  V01: image("V01", "An island perspective", "Sudut pandang dari pulau", { focus: "62% 48%", mobileFocus: "65% 53%" }),
  V02: image("V02", "Reviewing a story with the people who tell it", "Meninjau kisah bersama orang yang menceritakannya", { focus: "58% 48%" }),
  G01: image("G01", "One island, many ways to tell its story", "Satu pulau, banyak cara bercerita", { focus: "49% 55%" }),
  G02: image("G02", "Indigenous Stories", "Kisah Masyarakat Adat", { review: "community" }),
  G03: image("G03", "Surf", "Selancar", { focus: "50% 48%" }),
  G04: image("G04", "Food", "Kuliner", { focus: "55% 54%" }),
  G05: image("G05", "Conservation", "Konservasi", { focus: "55% 49%" }),
  G06: image("G06", "Performing Arts & Music", "Seni Pertunjukan dan Musik", { focus: "61% 47%" }),
  G07: image("G07", "The Making of Mentawai", "The Making of Mentawai", { focus: "56% 55%", review: "field-record" }),
  L01: image("L01", "The room and the stage", "Penonton dan panggung", { src: "/images/story/live-events.webp", focus: "66% 48%", mobileFocus: "70% 48%" }),
  L02: image("L02", "The last soundcheck", "Pemeriksaan suara terakhir", { focus: "57% 52%" }),
  L03: image("L03", "Capturing a moment the room can share", "Merekam momen untuk dibagikan", { focus: "58% 49%" }),
  S01: image("S01", "Inside the production desk", "Di meja produksi", { src: "/images/story/studio.webp", focus: "65% 53%", mobileFocus: "59% 55%" }),
  S02: image("S02", "Capturing the house audio", "Merekam suara dari panggung", { focus: "57% 50%" }),
  S03: image("S03", "From the edit to the viewer", "Dari penyuntingan ke penonton", { focus: "63% 52%" }),
  C01: image("C01", "A maker at work", "Seorang kreator sedang bekerja", { focus: "57% 49%" }),
  C02: image("C02", "Learning by making together", "Belajar dengan berkarya bersama", { focus: "54% 51%" }),
  C03: image("C03", "Sharing the finished work", "Membagikan karya yang selesai", { focus: "56% 53%" }),
  K01: image("K01", "A place to begin with consent", "Memulai dengan persetujuan", { focus: "60% 51%", review: "community" }),
  K02: image("K02", "Before anyone turns on the camera", "Sebelum kamera dinyalakan", { focus: "55% 57%", review: "community" }),
  R01: image("R01", "Planning and the first field visits", "Perencanaan dan kunjungan lapangan pertama", { focus: "59% 54%", review: "field-record" }),
  R02: image("R02", "A small production pilot", "Uji coba produksi skala kecil", { focus: "55% 52%" }),
  R03: image("R03", "A proposed space for the opening programme", "Usulan ruang untuk program pembukaan", { focus: "61% 50%" }),
  PA01: image("PA01", "Planning a production together", "Merencanakan produksi bersama", { focus: "61% 48%" }),
  PA02: image("PA02", "The work of getting a crew ready", "Pekerjaan menyiapkan tim produksi", { focus: "53% 53%" }),
  I01: image("I01", "A setting for a story chosen by the community", "Latar bagi kisah yang dipilih komunitas", { focus: "55% 47%", review: "community" }),
  I02: image("I02", "A story begins with permission", "Sebuah kisah dimulai dengan izin", { focus: "55% 53%", review: "community" }),
  SU01: image("SU01", "The shape of a break", "Bentuk pecahan ombak", { focus: "54% 52%" }),
  SU02: image("SU02", "Reading the water before paddling out", "Membaca kondisi air sebelum mendayung", { focus: "60% 52%" }),
  F01: image("F01", "An ingredient in its place", "Bahan pangan di tempat asalnya", { focus: "55% 52%" }),
  F02: image("F02", "One step in the kitchen", "Satu langkah di dapur", { focus: "55% 57%" }),
  CO01: image("CO01", "The habitat in context", "Habitat dan lingkungan sekitarnya", { focus: "50% 54%", review: "field-record" }),
  CO02: image("CO02", "The work behind an observation", "Pekerjaan di balik sebuah pengamatan", { focus: "57% 52%", review: "field-record" }),
  M01: image("M01", "Artists in rehearsal", "Para seniman saat berlatih", { focus: "57% 49%" }),
  M02: image("M02", "The craft behind the performance", "Keterampilan di balik pertunjukan", { focus: "56% 55%" }),
  D01: image("D01", "The beginning of a field record", "Awal dari sebuah catatan lapangan", { focus: "62% 49%", mobileFocus: "64% 53%", review: "field-record" }),
  D02: image("D02", "A room waiting for the first questions", "Sebuah ruang untuk pertanyaan pertama", { focus: "58% 50%", review: "community" }),
  D03: image("D03", "From a drawing to a decision", "Dari gambar ke keputusan", { focus: "56% 55%", review: "field-record" }),
  D04: image("D04", "A future readiness chapter", "Bab persiapan yang direncanakan", { focus: "57% 53%", review: "field-record" }),
};

export const pageArt: Readonly<Partial<Record<string, readonly [EditorialArt, ...EditorialArt[]]>>> = {
  vision: [art.V01, art.V02],
  programming: [art.G01],
  "cultural-protocols": [art.K01, art.K02],
  roadmap: [art.R01, art.R02, art.R03],
  partners: [art.PA01, art.PA02],
};

export const programmeCovers: Readonly<Partial<Record<string, EditorialArt>>> = {
  "indigenous-stories": art.G02,
  surf: art.G03,
  food: art.G04,
  conservation: art.G05,
  "performing-arts-music": art.G06,
  "building-mentawai-one": art.G07,
};

export const programmeCollaborationCovers: Readonly<Partial<Record<string, EditorialArt>>> = {
  "/live-events": art.L01,
  "/creators": art.M01,
};

export const strandArt: Readonly<Partial<Record<string, readonly [EditorialArt, EditorialArt]>>> = {
  "indigenous-stories": [art.I01, art.I02],
  surf: [art.SU01, art.SU02],
  food: [art.F01, art.F02],
  conservation: [art.CO01, art.CO02],
  "performing-arts-music": [art.M01, art.M02],
};

export const storyArt = {
  "live-events": [art.L01, art.L02, art.L03],
  studios: [art.S01, art.S02, art.S03],
  creators: [art.C01, art.C02, art.C03],
  making: [art.D01, art.D02, art.D03, art.CO01, art.D04],
} as const;
