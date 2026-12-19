export const storyScenes = [
  { id: "arrival", image: "arriving-at-dusk.webp", position: "57% center" },
  { id: "first-set", image: "listening-room.webp", position: "53% center" },
  { id: "beyond-the-room", image: "beyond-the-room.webp", position: "57% center" },
  { id: "after-the-show", image: "after-the-show.webp", position: "54% center" },
] as const;

export const storyChoices = ["visit", "watch"] as const;
export type StoryChoice = (typeof storyChoices)[number];

export const storyCopy = {
  en: {
    start: "Follow the evening",
    chapterNav: "One evening on Siberut",
    concept: "Concept imagery",
    heroAlt: "A guitarist at the microphone in a warmly lit room, seen from the audience at dusk.",
    choiceLabel: "Where would you spend the evening?",
    choices: { visit: "In the room", watch: "Watch from a TV" },
    scenes: {
      arrival: {
        nav: "Arrival",
        title: "The lights are on.",
        body: "The rain has eased. Music carries out from a room down the path. In the proposed island guide, you could see who’s playing, what time the set starts and how to get there, all from the TV where you’re staying.",
        alt: "Friends walk toward a warm, lit music room along a rain-darkened path.",
      },
      "first-set": {
        nav: "The first set",
        title: "Then the room goes quiet.",
        body: "For a moment, all you hear is a guitar and the people settling into their seats. In the pilot, each venue would host two shows a week and stream one set. An opening segment on the island channel would give everyone a chance to discover the room.",
        alt: "A guitarist’s hands at the start of a set with the audience close behind.",
      },
      "beyond-the-room": {
        nav: "Beyond the room",
        title: "The set can travel.",
        body: "A local crew carries the room’s sound and the artist’s performance to another screen. Guests could follow the venue from the island guide, then subscribe for its full streams and agreed replays.",
        alt: "A camera operator frames a live set from behind the audience.",
        outcomes: {
          visit: { title: "Save the room you found.", body: "You came for one show. Follow the venue for the next one, and take your subscription home if you want to keep watching.", link: "Explore the weekly lineup", href: "/pilot#music-schedule" },
          watch: { title: "Come back for the next set.", body: "Scan the venue’s code on a shared TV to subscribe on your phone. Future live sets and approved replays would stay with your account after you leave.", link: "Explore venue subscriptions", href: "/pilot#revenue-share" },
        },
      },
      "after-the-show": {
        nav: "After the show",
        title: "The work behind the next show.",
        body: "As the room empties, the musicians pack up and the crew saves the recording. A share of each subscription would return to the venue. A share from every station would go to the Universal Artist Fund, helping cover agreed fees and travel for visiting artists.",
        alt: "Two musicians smile as they pack a guitar away after the show.",
      },
    },
    pilotLink: "Explore the live-music pilot",
    creatorsLink: "Meet the creator pathway",
    protocolLink: "Read the cultural protocols",
    editionsTitle: "More of Siberut, in its own voice.",
    editionsBody: "Music is one way in. The same platform would make space for the island’s filmmakers, food producers, surfers and conservation teams, with consent and ownership agreed with the people whose stories are shared.",
  },
  id: {
    start: "Ikuti kisah malam ini",
    chapterNav: "Satu malam di Siberut",
    concept: "Ilustrasi konsep",
    heroAlt: "Gitaris di depan mikrofon dalam ruangan bercahaya hangat, terlihat dari antara penonton saat senja.",
    choiceLabel: "Di mana Anda ingin menikmati pertunjukan?",
    choices: { visit: "Datang ke lokasi", watch: "Tonton lewat TV" },
    scenes: {
      arrival: {
        nav: "Tiba di lokasi",
        title: "Lampu sudah menyala.",
        body: "Hujan mereda. Musik terdengar dari sebuah ruangan di ujung jalan. Lewat panduan pulau yang direncanakan, Anda dapat melihat siapa yang tampil, kapan pertunjukan dimulai, dan cara menuju lokasi dari TV di penginapan.",
        alt: "Beberapa teman berjalan menuju ruang musik yang terang lewat jalan setapak yang basah.",
      },
      "first-set": {
        nav: "Pertunjukan dimulai",
        title: "Lalu ruangan hening.",
        body: "Sejenak, yang terdengar hanya petikan gitar dan orang-orang yang mulai duduk. Dalam uji coba, setiap tempat akan menggelar dua pertunjukan per minggu dan menyiarkan salah satunya. Bagian pembuka di kanal pulau akan memperkenalkan panggung itu kepada lebih banyak orang.",
        alt: "Tangan seorang gitaris saat pertunjukan dimulai, dengan penonton duduk dekat panggung.",
      },
      "beyond-the-room": {
        nav: "Melampaui ruangan",
        title: "Musik terdengar lebih jauh.",
        body: "Kru lokal membawa suara ruangan dan penampilan artis ke layar lain. Tamu dapat mengikuti kanal tempat pertunjukan lewat panduan pulau, lalu berlangganan untuk menonton siaran lengkap dan tayangan ulang yang disetujui.",
        alt: "Operator kamera merekam pertunjukan dari belakang penonton.",
        outcomes: {
          visit: { title: "Simpan tempat yang Anda temukan.", body: "Anda datang untuk satu pertunjukan. Ikuti kanalnya untuk mengetahui jadwal berikutnya, dan lanjutkan langganan setelah pulang jika ingin terus menonton.", link: "Lihat jadwal mingguan", href: "/pilot#music-schedule" },
          watch: { title: "Saksikan pertunjukan berikutnya.", body: "Pindai kode dari TV bersama untuk berlangganan lewat ponsel. Siaran mendatang dan tayangan ulang yang disetujui tetap dapat ditonton dari akun Anda setelah pulang.", link: "Jelajahi langganan kanal", href: "/pilot#revenue-share" },
        },
      },
      "after-the-show": {
        nav: "Usai pertunjukan",
        title: "Mempersiapkan pertunjukan berikutnya.",
        body: "Saat ruangan kosong, para musisi berkemas dan kru menyimpan rekaman. Sebagian pendapatan langganan akan kembali ke pengelola tempat. Sebagian lagi dari setiap kanal masuk ke Dana Artis Universal untuk membantu membayar honor dan perjalanan artis tamu sesuai kesepakatan.",
        alt: "Dua musisi tersenyum sambil memasukkan gitar ke dalam kotak setelah pertunjukan.",
      },
    },
    pilotLink: "Jelajahi uji coba siaran musik",
    creatorsLink: "Lihat jalur pengembangan kreator",
    protocolLink: "Baca protokol budaya",
    editionsTitle: "Lebih banyak kisah dari Siberut, dalam suaranya sendiri.",
    editionsBody: "Musik menjadi salah satu pintu masuk. Platform ini juga direncanakan untuk pembuat film, pelaku kuliner, peselancar dan tim konservasi di pulau ini. Persetujuan serta kepemilikan karya disepakati bersama orang-orang yang kisahnya dibagikan.",
  },
} as const;
