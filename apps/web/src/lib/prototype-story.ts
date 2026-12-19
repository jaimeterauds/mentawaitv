import type { Locale } from "./i18n";

export type ViewMode = "visit" | "watch";
export type Phase = 0 | 1 | 2 | 3;
export type Asset = {
  src: string;
  placement?: string;
  focus?: string;
  mobileFocus?: string;
  review?: "community" | "field-record";
};
export type Shot = Asset & { inset?: Asset };
type Four<T> = readonly [T, T, T, T];

export type Chapter = {
  id: string;
  desktop: number;
  mobile: number;
  mobilePanelAt?: number;
  shots: Four<Shot>;
  label: string;
  titles: Four<string>;
  detail: string;
};

type ChapterLayout = Pick<Chapter, "id" | "desktop" | "mobile" | "mobilePanelAt" | "shots">;
type ChapterText = Pick<Chapter, "label" | "titles" | "detail">;

const concept = (placement: string, name: string, focus?: string, mobileFocus?: string): Asset => ({
  src: "/images/prototype/" + name + ".webp", placement, focus, mobileFocus
});
const existing = (placement: string, name: string, focus?: string, mobileFocus?: string): Asset => ({
  src: "/images/story/" + name + ".webp", placement, focus, mobileFocus
});
const hold = (shot: Shot): Four<Shot> => [shot, shot, shot, shot];

const shoreline = concept("H01", "approach", "50% 49%", "58% 52%");
const soundcheck = existing("H04A", "listening-room", "51% 44%", "38% 46%");
const camera = existing("H04B", "beyond-the-room", "55% 44%", "59% 48%");
const stage = existing("P03", "first-note", "61% 46%", "72% 50%");
const makingImage = concept("H06", "field-record", "60% 55%", "65% 55%");
export const makingPath = "programming/building-mentawai-one";

const homeLayout: ChapterLayout[] = [
  { id: "arrival", desktop: 145, mobile: 127, mobilePanelAt: 0.89, shots: hold(shoreline) },
  { id: "island-programmes", desktop: 115, mobile: 100, mobilePanelAt: 0.72, shots: [
    concept("H02A", "surf", "53% 49%"), concept("H02B", "food", "51% 48%"),
    concept("H02C", "conservation", "59% 46%"), concept("H02D", "waterfront", "53% 50%")
  ] },
  { id: "island-guide", desktop: 90, mobile: 70, mobilePanelAt: 0.54, shots: hold(concept("H03", "guide-room", "66% 48%", "67% 46%")) },
  { id: "beyond-the-room", desktop: 95, mobile: 76, mobilePanelAt: 0.98, shots: [
    soundcheck, soundcheck, { ...camera, inset: soundcheck }, camera
  ] },
  { id: "after-the-show", desktop: 85, mobile: 66, mobilePanelAt: 0.64, shots: hold(existing("H05", "after-the-show", "52% 43%")) },
  { id: "the-making", desktop: 95, mobile: 74, mobilePanelAt: 0.43, shots: hold(makingImage) },
];

const pilotLayout: ChapterLayout[] = [
  { id: "island-guide", desktop: 85, mobile: 66, mobilePanelAt: 0.66, shots: hold(concept("P01", "guest-room", "60% 50%", "66% 49%")) },
  { id: "music-schedule", desktop: 100, mobile: 82, mobilePanelAt: 0.38, shots: hold(existing("P02", "arriving-at-dusk", "58% 45%", "57% 49%")) },
  { id: "friday-feature", desktop: 95, mobile: 76, mobilePanelAt: 0.68, shots: [
    stage, stage, { ...stage, inset: { ...camera, placement: undefined } }, stage
  ] },
  { id: "venue-station", desktop: 100, mobile: 78, mobilePanelAt: 0.57, shots: hold(concept("P04", "station", "59% 52%")) },
  { id: "revenue-share", desktop: 110, mobile: 84, mobilePanelAt: 0.76, shots: hold(concept("P05", "settlement", "60% 46%", "66% 47%")) },
  { id: "artist-fund", desktop: 95, mobile: 74, mobilePanelAt: 0.61, shots: hold(concept("P06", "artist-travel", "56% 46%")) },
];

const homeText: Record<Locale, ChapterText[]> = {
  en: [
    { label: "Arrival", titles: ["A return to the real.", "The room becomes a broadcast.", "One performance. Two ways to watch.", "From the stage to your screen."],
      detail: "An island home for people who make, perform and learn together. Mentawai TV would share that life through stories and performances made with the people who live here." },
    { label: "Island life", titles: ["First light on the water.", "Where our food comes from.", "The work of conservation.", "Six ways into island life."],
      detail: "Life on the island reaches the screen through surf, food, conservation, Indigenous stories, performance and the making of Mentawai One." },
    { label: "Island guide", titles: ["Turn on the TV.", "Find your way around Siberut.", "Who’s playing tonight?", "Open the weekly guide."],
      detail: "On a participating television, the proposed guide would open at startup. One free screen for transport, food, activities and tonight’s music." },
    { label: "The live set", titles: ["It begins in rehearsal.", "Then the room goes quiet.", "A local crew brings the set to the screen.", "The next performers learn the craft."],
      detail: "With the island’s planned arts and music institutions, Mentawai TV would film live sets and share how they’re made, from rehearsal and soundcheck to workshops led by artists." },
    { label: "After the show", titles: ["The room empties.", "Follow the room you found.", "Who earns from the next set?", "Give the next show a start."],
      detail: "A share of each subscription would return to the venue. The Universal Artist Fund would pool its share across stations to support agreed fees and travel." },
    { label: "The documentary", titles: ["Long before opening.", "The Making of Mentawai", "A record of the choices that shape a place.", "Follow the documentary."],
      detail: "Can Mentawai One create opportunity while protecting what makes Siberut distinctive? Follow the people and decisions shaping that question through to opening." },
  ],
  id: [
    { label: "Tiba", titles: ["Kembali pada yang nyata.", "Pertunjukan masuk ke siaran.", "Satu pertunjukan. Dua cara menonton.", "Dari panggung ke layar Anda."],
      detail: "Sebuah rumah bagi mereka yang berkarya, tampil, dan belajar bersama. Mentawai TV ingin membawa kehidupan itu ke layar lewat kisah dan pertunjukan yang dibuat bersama warga pulau." },
    { label: "Kehidupan pulau", titles: ["Cahaya pertama di laut.", "Dari mana makanan kita berasal.", "Kerja konservasi.", "Enam cara mengenal kehidupan pulau."],
      detail: "Kehidupan pulau hadir di layar lewat selancar, kuliner, konservasi, kisah masyarakat adat, seni pertunjukan, dan perjalanan pembangunan Mentawai One." },
    { label: "Panduan pulau", titles: ["Nyalakan TV.", "Temukan jalan Anda di Siberut.", "Siapa yang tampil malam ini?", "Buka panduan mingguan."],
      detail: "Panduan ini direncanakan terbuka saat TV peserta uji coba dinyalakan. Informasi transportasi, tempat makan, kegiatan, dan musik malam ini dapat diakses gratis." },
    { label: "Pertunjukan", titles: ["Semuanya bermula dari latihan.", "Lalu ruangan hening.", "Kru lokal membawa pertunjukan ke layar.", "Generasi berikutnya belajar berkarya."],
      detail: "Bersama lembaga seni dan musik yang direncanakan di pulau, Mentawai TV ingin merekam pertunjukan langsung dan berbagi proses di baliknya, dari latihan dan pemeriksaan suara hingga lokakarya yang dipandu seniman." },
    { label: "Usai acara", titles: ["Ruangan mulai kosong.", "Ikuti panggung yang Anda temukan.", "Siapa yang menerima bagi hasil?", "Dukung pertunjukan berikutnya."],
      detail: "Sebagian langganan kembali ke pengelola tempat. Dana Artis Universal menghimpun bagiannya dari semua kanal untuk mendukung honor dan perjalanan sesuai kesepakatan." },
    { label: "Dokumenter", titles: ["Jauh sebelum pembukaan.", "The Making of Mentawai", "Catatan keputusan yang membentuk sebuah tempat.", "Ikuti dokumenternya."],
      detail: "Bisakah Mentawai One membuka peluang sambil menjaga keunikan Siberut? Ikuti kisah orang-orang dan keputusan yang menentukan jawabannya hingga pembukaan." },
  ],
};

const pilotText: Record<Locale, ChapterText[]> = {
  en: [
    { label: "Island guide", titles: ["You’ve just arrived.", "The island guide opens.", "See what’s happening tonight.", "Explore the island guide."],
      detail: "An eight-week pilot would put the free island guide on participating TVs. Transport, dining, activities and live music would all be available without an account." },
    { label: "Sample week", titles: ["Three venues.", "Six shows you can attend.", "One stream from each room.", "The Friday feature rotates."],
      detail: "Each of the three sample venues hosts two in-person shows and streams one set. The free opening segment rotates between the venues. Times are local (WIB)." },
    { label: "Friday feature", titles: ["Friday, 19:30 WIB.", "The opening set goes live.", "In the room or on TV?", "Continue to the venue station."],
      detail: "A visiting artist and local opener take the stage. See how the guide would help you go in person or watch the free opening on TV." },
    { label: "Venue station", titles: ["Open the venue station.", "Follow for free.", "Unlock more of the set.", "Keep watching after your stay."],
      detail: "Follow a venue for reminders. A station subscription would unlock its full streams and approved replays. The subscription would belong to the viewer’s account." },
    { label: "Revenue share", titles: ["A month for one station.", "Start with receipts and deductions.", "Split what the station actually receives.", "Try the monthly split."],
      detail: "The venue, Mentawai TV and the pooled artist fund share net receipts. The price, deductions and amounts shown are illustrative." },
    { label: "Artist fund", titles: ["One fund across the island.", "Agree the fee before travel.", "Help cover the cost of the trip.", "What the pilot would measure."],
      detail: "The Universal Artist Fund could top up an agreed artist fee or cover approved travel and accommodation. A starting reserve backs the first commitments." },
  ],
  id: [
    { label: "Panduan pulau", titles: ["Anda baru saja tiba.", "Panduan pulau terbuka.", "Lihat agenda malam ini.", "Jelajahi panduan pulau."],
      detail: "Dalam uji coba delapan minggu, panduan pulau akan tersedia gratis di TV peserta. Informasi transportasi, kuliner, kegiatan, dan musik bisa dibuka tanpa akun." },
    { label: "Contoh jadwal", titles: ["Tiga tempat pertunjukan.", "Enam pertunjukan di lokasi.", "Satu siaran dari tiap panggung.", "Siaran pilihan Jumat bergilir."],
      detail: "Ketiga tempat contoh masing-masing mengadakan dua pertunjukan dan menyiarkan satu sesi. Bagian pembuka gratis bergilir di antara ketiganya. Semua waktu dalam WIB." },
    { label: "Pilihan Jumat", titles: ["Jumat, 19.30 WIB.", "Sesi pembuka mulai disiarkan.", "Datang langsung atau lewat TV?", "Lanjutkan ke kanal tempat."],
      detail: "Artis tamu dan penampil pembuka lokal naik panggung. Lihat cara panduan mengarahkan Anda untuk datang atau menyaksikan bagian pembuka gratis di TV." },
    { label: "Kanal tempat", titles: ["Buka kanal tempat pertunjukan.", "Ikuti gratis.", "Buka akses ke siaran lengkap.", "Terus menonton setelah pulang."],
      detail: "Ikuti sebuah tempat untuk mendapat pengingat. Langganan kanal membuka siaran lengkap dan tayangan ulang yang disetujui. Langganan melekat pada akun penonton." },
    { label: "Pembagian pendapatan", titles: ["Sebulan untuk satu kanal.", "Mulai dari penerimaan dan potongan.", "Bagikan penerimaan bersih.", "Coba pembagian bulanan."],
      detail: "Penerimaan bersih dibagi antara pengelola tempat, Mentawai TV, dan dana bersama untuk artis. Harga, potongan, dan jumlah pembayaran di sini merupakan contoh." },
    { label: "Dana artis", titles: ["Satu dana untuk seluruh pulau.", "Sepakati honor sebelum berangkat.", "Bantu menanggung biaya perjalanan.", "Apa yang diuji dalam pilot."],
      detail: "Dana Artis Universal dapat menambah honor yang disepakati atau menutup biaya perjalanan dan penginapan yang disetujui. Dana awal menjamin komitmen pertama." },
  ],
};

const build = (layout: ChapterLayout[], copy: ChapterText[]) =>
  layout.map((scene, index): Chapter => ({ ...scene, ...copy[index] }));

export const chapters = {
  home: { en: build(homeLayout, homeText.en), id: build(homeLayout, homeText.id) },
  pilot: { en: build(pilotLayout, pilotText.en), id: build(pilotLayout, pilotText.id) }
};
