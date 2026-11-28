export const site = {
  name: "Info Subaru Jakarta",
  salesName: "Mas Erik Subaru Jakarta",
  whatsapp: "62895420110010",
  displayPhone: "0895 4201 10010",
  dealer: "Plaza Subaru Kebon Jeruk",
  address:
    "Jl. Panjang No.26, Kedoya Utara, Kec. Kb. Jeruk, Kota Jakarta Barat, DKI Jakarta 11520",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Plaza%20Subaru%20Kebon%20Jeruk%20Jakarta",
};

export type Model = {
  slug: string;
  name: string;
  eyebrow: string;
  category: "SUV" | "Sports Car" | "Wagon";
  tagline: string;
  description: string;
  image: string;
  accent: string;
  highlights: string[];
  price: string;
  specs: { label: string; value: string }[];
};

export const models: Model[] = [
  {
    slug: "crosstrek",
    name: "Crosstrek",
    price: "Rp589.500.000",
    eyebrow: "SUV Kompak",
    category: "SUV",
    tagline: "Siap menemani setiap sisi kota dan petualangan.",
    description:
      "SUV kompak yang terasa lincah untuk rutinitas harian, sekaligus siap diajak mengeksplorasi lebih jauh.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_crosstrek.png",
    accent: "#d71920",
    highlights: ["Desain tangguh", "Kabin praktis", "Karakter berkendara percaya diri"],
    specs: [
      { label: "Harga mulai", value: "Rp589.500.000" },
      { label: "Mesin", value: "2.0L Boxer" },
      { label: "Tenaga", value: "156 PS" },
      { label: "Torsi", value: "196 Nm" },
      { label: "0–100 km/jam", value: "10,5 detik" },
      { label: "Penggerak", value: "Symmetrical AWD" },
      { label: "Ground clearance", value: "220 mm" }
    ],
  },
  {
    slug: "forester",
    name: "Forester",
    price: "Rp735.500.000",
    eyebrow: "Family SUV",
    category: "SUV",
    tagline: "Ruang nyaman untuk perjalanan yang berarti.",
    description:
      "SUV serbaguna dengan visibilitas yang baik dan ruang yang mendukung aktivitas keluarga sehari-hari.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_the_all-new_forester.png",
    accent: "#456b58",
    highlights: ["Nyaman untuk keluarga", "Visibilitas luas", "Fleksibel untuk perjalanan"],
    specs: [
      { label: "Harga mulai", value: "Rp735.500.000" },
      { label: "Mesin", value: "2.5L Boxer" },
      { label: "Tenaga", value: "185 PS" },
      { label: "Torsi", value: "247 Nm" },
      { label: "0–100 km/jam", value: "9,7 detik" },
      { label: "Penggerak", value: "Symmetrical AWD" },
      { label: "Ground clearance", value: "220 mm" }
    ],
  },
  {
    slug: "outback",
    name: "Outback",
    price: "Rp1.025.000.000",
    eyebrow: "Crossover Wagon",
    category: "Wagon",
    tagline: "Lebih jauh, lebih nyaman, lebih siap.",
    description:
      "Crossover wagon untuk Anda yang menginginkan kenyamanan perjalanan jauh dengan karakter Subaru yang khas.",
    image: "https://inging.s3.ap-southeast-1.amazonaws.com/website/vehicles/All+New+Outback.png",
    accent: "#b27831",
    highlights: ["Ruang lega", "Nyaman untuk perjalanan jauh", "Ground clearance fungsional"],
    specs: [
      { label: "Harga mulai", value: "Rp1.025.000.000" },
      { label: "Mesin", value: "2.5L Boxer" },
      { label: "Tenaga", value: "188 PS" },
      { label: "Torsi", value: "245 Nm" },
      { label: "0–100 km/jam", value: "9,6 detik" },
      { label: "Penggerak", value: "Symmetrical AWD" },
      { label: "Ground clearance", value: "213 mm" }
    ],
  },
  {
    slug: "brz",
    name: "BRZ",
    price: "Rp940.000.000 (MT EyeSight)",
    eyebrow: "Sports Car",
    category: "Sports Car",
    tagline: "Dibuat untuk rasa berkendara yang murni.",
    description:
      "Sports car dengan fokus pada koneksi pengemudi, proporsi atletis, dan pengalaman berkendara yang berkesan.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_brz.png",
    accent: "#825eaf",
    highlights: ["Proporsi sporty", "Fokus pada pengemudi", "Handling yang engaging"],
    specs: [
      { label: "Harga mulai", value: "Rp940.000.000 (MT EyeSight)" },
      { label: "Mesin", value: "2.4L Boxer FA24" },
      { label: "Tenaga", value: "237 PS" },
      { label: "Torsi", value: "250 Nm" },
      { label: "0–100 km/jam", value: "6,3 detik (MT)" },
      { label: "Penggerak", value: "RWD" },
      { label: "Ground clearance", value: "130 mm" }
    ],
  },
  {
    slug: "wrx",
    name: "WRX",
    price: "Rp909.500.000 (M/T EyeSight)",
    eyebrow: "Performance Sedan",
    category: "Sports Car",
    tagline: "Karakter performa yang hadir setiap hari.",
    description:
      "Sedan performa dengan desain berani untuk Anda yang ingin membawa semangat motorsport ke perjalanan harian.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png",
    accent: "#1f6c9b",
    highlights: ["Desain berkarakter", "Performa responsif", "Kabin untuk penggunaan harian"],
    specs: [
      { label: "Harga mulai", value: "Rp909.500.000 (M/T EyeSight)" },
      { label: "Mesin", value: "2.4L Boxer Turbo" },
      { label: "Tenaga", value: "275 PS" },
      { label: "Torsi", value: "350 Nm" },
      { label: "0–100 km/jam", value: "6,0 detik" },
      { label: "Penggerak", value: "Symmetrical AWD" }
    ],
  },
  {
    slug: "wrx-wagon",
    name: "WRX Wagon",
    price: "Rp1.010.500.000 (GT-S)",
    eyebrow: "Performance Wagon",
    category: "Wagon",
    tagline: "Performa yang memberi ruang lebih banyak.",
    description:
      "Format wagon yang lebih fleksibel dengan semangat performa WRX untuk rutinitas dan perjalanan bersama.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx_wagon.png",
    accent: "#c28735",
    highlights: ["Format lebih fleksibel", "Karakter sporty", "Praktis untuk aktivitas"],
    specs: [
      { label: "Harga mulai", value: "Rp1.010.500.000 (GT-S)" },
      { label: "Mesin", value: "2.4L Boxer Turbo" },
      { label: "Tenaga", value: "275 PS" },
      { label: "Torsi", value: "350 Nm" },
      { label: "0–100 km/jam", value: "6,1 detik" },
      { label: "Penggerak", value: "Symmetrical AWD (VTD)" }
    ],
  },
];

export const technology = [
  { number: "01", title: "Boxer Engine", text: "Konfigurasi piston horizontal yang saling berlawanan, menjadi salah satu karakter engineering Subaru." },
  { number: "02", title: "Symmetrical AWD", text: "Konsep sistem penggerak yang dirancang untuk membantu menghadirkan keseimbangan dan kontrol." },
  { number: "03", title: "EyeSight", text: "Teknologi bantuan pengemudi. Fitur dan ketersediaannya dapat berbeda menurut model dan varian." },
  { number: "04", title: "Subaru Global Platform", text: "Fondasi kendaraan yang mendukung pendekatan Subaru pada struktur dan pengalaman berkendara." },
];

export const faqs = [
  { q: "Apakah bisa membeli Subaru secara kredit?", a: "Bisa dikonsultasikan. Mas Erik akan membantu menjelaskan pilihan pembelian yang tersedia sesuai kebutuhan dan program yang sedang berjalan." },
  { q: "Apakah tersedia layanan trade-in?", a: "Informasi trade-in dapat dibantu melalui konsultasi. Nilai dan prosesnya perlu dikonfirmasi berdasarkan kondisi kendaraan." },
  { q: "Bagaimana cara booking test drive?", a: "Isi formulir test drive, lalu Anda akan diarahkan ke WhatsApp untuk menentukan jadwal. Jadwal dinyatakan tersedia setelah dikonfirmasi manual." },
  { q: "Di mana lokasi Plaza Subaru Kebon Jeruk?", a: "Dealer berada di Jl. Panjang No.26, Kedoya Utara, Jakarta Barat. Gunakan tombol petunjuk arah pada halaman Kontak." },
];

export type Article = {
  category: string;
  tag?: string;
  date: string;
  title: string;
  text: string;
  image: string;
  href?: string;
};

export const articles: Article[] = [
  {
    category: "Event & Promo",
    tag: "EVENT",
    date: "15 NOV 2026 · EVENT SHOWROOM",
    title: "Subaru Weekend Gathering & Test Drive Experience di Plaza Subaru Kebon Jeruk",
    text: "Dapatkan promo spesial akhir tahun, voucher bensin, diskon khusus trade-in, bunga 0%, dan kesempatan test drive eksklusif lini Crosstrek, Forester, hingga WRX.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_wrx.png",
    href: "/artikel",
  },
  {
    category: "Brosur & Flyer",
    tag: "FLYER",
    date: "NOVEMBER 2026 · BROSUR RESMI",
    title: "Brosur Spesifikasi & Skema Cicilan Resmi Subaru Forester & Crosstrek 2026",
    text: "Informasi lengkap simulasi kredit DP ringan, rincian garansi resmi 3 tahun / 100.000 KM, serta paket servis berkala yang berlaku bulan ini.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_the_all-new_forester.png",
    href: "/artikel",
  },
  {
    category: "Info Edukasi",
    tag: "ARTIKEL",
    date: "06 NOV 2026 · 4 MIN READ",
    title: "Apa Itu Boxer Engine & Symmetrical AWD? Keunggulan Nyata untuk Jalanan Jakarta",
    text: "Mengenal konfigurasi mesin horizontal dan sistem penggerak semua roda khas Subaru yang memberikan stabilitas maksimal saat hujan dan jalan licin.",
    image: "https://inging.s3-ap-southeast-1.amazonaws.com/website/vehicles/img_1_crosstrek.png",
    href: "/artikel",
  },
];

