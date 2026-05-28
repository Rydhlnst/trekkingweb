export type NavItem = {
  label: string;
  href: string;
};

export type PackageItem = {
  name: string;
  description: string;
  duration: string;
  difficulty: string;
  idealFor: string;
  price: string;
  image: string;
};

export type RouteItem = {
  name: string;
  difficulty: string;
  duration: string;
  highlight: string;
  image: string;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const navItems: NavItem[] = [
  { label: "Paket", href: "#paket" },
  { label: "Rute", href: "#rute" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const heroStats = ["3+ Rute Populer", "Guide Lokal", "Private & Group Trip"];

export const packages: PackageItem[] = [
  {
    name: "Beginner Trek",
    description:
      "Paket trekking Sentul Bogor dengan jalur santai dan pendampingan guide lokal untuk peserta pemula.",
    duration: "2-3 jam",
    difficulty: "Mudah",
    idealFor: "Pemula, pasangan, keluarga kecil",
    price: "Mulai Rp250.000 / orang",
    image: "/images/gallery-main.svg",
  },
  {
    name: "Waterfall Trek",
    description:
      "Eksplorasi trekking curug Sentul melalui jalur hutan dan sungai dengan ritme hiking ringan.",
    duration: "3-5 jam",
    difficulty: "Menengah",
    idealFor: "Traveler aktif, komunitas kecil",
    price: "Mulai Rp350.000 / orang",
    image: "/images/gallery-2.svg",
  },
  {
    name: "Private Group Trek",
    description:
      "Private trekking Sentul untuk komunitas, family trip, dan corporate gathering dengan rute yang disesuaikan.",
    duration: "Sesuai request",
    difficulty: "Fleksibel",
    idealFor: "Kantor, komunitas, group trip",
    price: "Mulai Rp1.800.000 / grup",
    image: "/images/gallery-3.svg",
  },
];

export const routes: RouteItem[] = [
  {
    name: "Curug Leuwi Hejo",
    difficulty: "Mudah",
    duration: "2-3 jam",
    highlight: "Rute populer wisata alam Sentul dengan air jernih dan akses yang ramah pemula.",
    image: "/images/gallery-1.svg",
  },
  {
    name: "Goa Garunggang",
    difficulty: "Menengah",
    duration: "3-4 jam",
    highlight: "Trekking Sentul menengah dengan nuansa batuan alami dan jalur hutan yang lebih eksploratif.",
    image: "/images/gallery-3.svg",
  },
  {
    name: "Curug Cibaliung",
    difficulty: "Menengah",
    duration: "3-5 jam",
    highlight: "Jalur sungai segar untuk peserta yang ingin hiking Sentul dengan durasi lebih panjang.",
    image: "/images/gallery-main.svg",
  },
  {
    name: "Hutan Pinus Sentul",
    difficulty: "Mudah",
    duration: "2-3 jam",
    highlight: "Rute tenang untuk family trekking Sentul dan private trip akhir pekan.",
    image: "/images/gallery-4.svg",
  },
];

export const galleryImages = [
  "/images/gallery-main.svg",
  "/images/gallery-1.svg",
  "/images/gallery-2.svg",
  "/images/gallery-3.svg",
  "/images/gallery-4.svg",
  "/images/gallery-1.svg",
];

export const featureRows = [
  "Guide lokal berpengalaman",
  "Rute bisa disesuaikan",
  "Cocok untuk pemula",
  "Bisa private trip",
  "Dokumentasi opsional",
  "Booking mudah via WhatsApp",
];

export const bookingSteps = [
  "Pilih paket trekking",
  "Konsultasi jadwal via WhatsApp",
  "Konfirmasi peserta dan meeting point",
  "Trekking bersama guide lokal",
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Rina P.",
    role: "Jakarta",
    quote:
      "Trip-nya rapi, guidenya sabar, dan jalurnya enak untuk pemula. Kami jadi lebih nyaman menikmati alam.",
  },
  {
    name: "Fahri A.",
    role: "Depok",
    quote:
      "Private group trek sangat terarah. Dari briefing sampai finish semua terasa profesional dan tidak terburu-buru.",
  },
  {
    name: "Nadia S.",
    role: "Bogor",
    quote:
      "Saya suka karena rutenya fleksibel dan komunikasinya cepat. Pengalaman trekking jadi lebih tenang dan aman.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Apakah trekking Sentul cocok untuk pemula?",
    answer:
      "Cocok. Rute trekking Sentul untuk pemula dipilih berdasarkan pace peserta, durasi, dan kondisi jalur pada hari trip.",
  },
  {
    question: "Berapa lama durasi trekking di Sentul?",
    answer:
      "Durasi bervariasi sekitar 2-5 jam, tergantung paket trekking Sentul, titik rute, serta kebutuhan peserta.",
  },
  {
    question: "Apa saja yang perlu dibawa saat trekking?",
    answer:
      "Gunakan sepatu yang nyaman, pakaian ringan, topi, air minum tambahan, dan obat pribadi jika diperlukan.",
  },
  {
    question: "Apakah bisa booking private trekking Sentul?",
    answer:
      "Bisa. Anda dapat memilih private trekking Sentul dengan jadwal fleksibel untuk pasangan, keluarga, atau group kecil.",
  },
  {
    question: "Apakah trekking tetap jalan saat hujan?",
    answer:
      "Tim akan evaluasi kondisi jalur. Jika cuaca tidak aman, jadwal dapat disesuaikan agar perjalanan tetap nyaman.",
  },
  {
    question: "Apakah tersedia guide lokal?",
    answer:
      "Ya, setiap trip didampingi guide lokal yang memahami karakter rute trekking Sentul dan titik-titik curug populer.",
  },
  {
    question: "Apakah cocok untuk family gathering atau corporate trip?",
    answer:
      "Cocok. Kami melayani family trekking Sentul, outing komunitas, hingga corporate gathering dengan pengaturan jalur yang rapi.",
  },
];
