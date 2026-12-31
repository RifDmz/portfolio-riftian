import type { LocalizedText } from '../context/LanguageContext';

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  type: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  highlights: LocalizedText[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'rspc-ihc',
    company: 'RS Pelabuhan Cirebon (IHC)',
    role: {
      id: 'Software Development Intern – MagangHub',
      en: 'Software Development Intern – MagangHub',
    },
    type: { id: 'Magang Industri', en: 'Industry Internship' },
    period: { id: '2026 – Sekarang', en: '2026 – Present' },
    location: 'Cirebon, Indonesia',
    summary: {
      id: 'Mengembangkan dan memelihara aplikasi operasional internal rumah sakit serta modul Rekam Medis Elektronik (EMR/SIMRS) dalam lingkungan jaringan lokal (LAN) rumah sakit.',
      en: 'Developing and maintaining hospital internal operational applications and Electronic Medical Record (EMR/SIMRS) modules within the hospital intranet environment.',
    },
    highlights: [
      {
        id: 'Mengembangkan aplikasi web berbasis PHP Native, Oracle Database, MySQL, dan PDO SQLite.',
        en: 'Developed web applications using PHP Native, Oracle Database, MySQL, and PDO SQLite.',
      },
      {
        id: 'Berpartisipasi dalam pengembangan dan pemeliharaan modul EMR/SIMRS pada area layanan Kamar Operasi (OK), Hemodialisa, dan Gizi.',
        en: 'Contributed to developing and maintaining EMR/SIMRS clinical modules covering Operating Room (OK), Hemodialysis, and Nutrition (Gizi) units.',
      },
      {
        id: 'Membangun dan mengintegrasikan ekosistem aplikasi internal RSPC-BURN (Portal Hub, SIDAKK, SIRAJIN, dan SIPPI).',
        en: 'Built and integrated the RSPC-BURN internal application ecosystem (Portal Hub, SIDAKK, SIRAJIN, and SIPPI).',
      },
      {
        id: 'Menerapkan integrasi database dan REST API (termasuk sinkronisasi data pegawai SIMPERS ke SIRAJIN).',
        en: 'Implemented database and REST API integrations (including SIMPERS employee data synchronization into SIRAJIN).',
      },
      {
        id: 'Melakukan analisis kebutuhan pengguna bersama komite/unit klinis, pengujian fungsional, dan dokumentasi teknis.',
        en: 'Conducted user requirement analysis with clinical committees, functional testing, and technical documentation.',
      },
    ],
    technologies: ['PHP Native', 'Oracle DB', 'MySQL', 'PDO SQLite', 'REST API', 'JavaScript', 'Git'],
  },
  {
    id: 'konsultask-founder',
    company: 'KonsulTask',
    role: {
      id: 'Founder & Fullstack Developer',
      en: 'Founder & Fullstack Developer',
    },
    type: { id: 'Produk Sendiri', en: 'Venture / Product' },
    period: { id: '2026 – Sekarang', en: '2026 – Present' },
    location: 'Cirebon, Indonesia',
    summary: {
      id: 'Menginisiasi platform internal dan sistem manajemen operasional layanan konsultasi serta membangun dashboard terpadu berbasis Supabase untuk transparansi transaksi dan koordinasi mitra.',
      en: 'Initiated an internal operations platform for consulting services and built a unified Supabase-backed dashboard for transaction transparency and partner coordination.',
    },
    highlights: [
      {
        id: 'Merancang alur kerja operasional tim, skema kerja sama mitra, dan arsitektur database bersama (shared database).',
        en: 'Designed team operational workflows, partner agreements, and shared database architecture.',
      },
      {
        id: 'Membangun KonsulTask Internal Dashboard v2 menggunakan HTML, CSS, JavaScript, dan Supabase (Auth + Realtime/Postgres).',
        en: 'Built KonsulTask Internal Dashboard v2 using HTML, CSS, JavaScript, and Supabase (Auth + Postgres).',
      },
    ],
    technologies: ['JavaScript', 'Supabase', 'PostgreSQL', 'HTML/CSS', 'System Design'],
  },
  {
    id: 'tanyain-it',
    company: 'Tanya.In',
    role: {
      id: 'IT & Academic Consultant (Freelance)',
      en: 'IT & Academic Consultant (Freelance)',
    },
    type: { id: 'Freelance / Vendor', en: 'Freelance / Vendor' },
    period: { id: 'Februari 2026 – Sekarang', en: 'February 2026 – Present' },
    location: 'Remote / Cirebon',
    summary: {
      id: 'Memberikan konsultasi teknis pengembangan perangkat lunak, perancangan arsitektur sistem, serta membangun solusi web, aplikasi mobile Flutter, dan sistem pemantauan IoT untuk berbagai kebutuhan klien.',
      en: 'Providing technical consulting on software development and system architecture, while delivering web apps, Flutter mobile apps, and IoT monitoring solutions for diverse client requirements.',
    },
    highlights: [
      {
        id: 'Menerjemahkan kebutuhan domain klien menjadi arsitektur aplikasi web (PHP/Node.js/Express), mobile (Flutter), dan integrasi IoT/Firebase.',
        en: 'Translated client domain requirements into web (PHP/Node.js/Express), mobile (Flutter), and IoT/Firebase applications.',
      },
      {
        id: 'Menyusun dokumentasi teknis, struktur database, serta melakukan pendampingan pengujian dan serah terima sistem.',
        en: 'Authored technical documentation, database schemas, and guided system testing and handover.',
      },
    ],
    technologies: ['Flutter', 'PHP', 'Node.js', 'Express.js', 'Firebase', 'MySQL', 'ESP32'],
  },
  {
    id: 'tanyain-marketing',
    company: 'Tanya.In',
    role: {
      id: 'Digital Marketing (Freelance)',
      en: 'Digital Marketing (Freelance)',
    },
    type: { id: 'Freelance', en: 'Freelance' },
    period: { id: 'Februari – September 2026', en: 'February – September 2026' },
    location: 'Remote',
    summary: {
      id: 'Mendukung strategi komunikasi digital, perencanaan konten, dan pengelolaan kampanye pemasaran untuk meningkatkan jangkauan audiens dan konversi pertanyaan calon klien.',
      en: 'Supported digital communication strategy, content planning, and campaign execution to grow audience reach and client inquiries.',
    },
    highlights: [
      {
        id: 'Merencanakan kalender konten dan materi promosi digital sesuai segmen audiens.',
        en: 'Planned content calendars and digital promotional assets aligned with target audience segments.',
      },
      {
        id: 'Mengevaluasi performa interaksi kampanye untuk perbaikan pesan dan penawaran layanan.',
        en: 'Evaluated campaign engagement metrics to refine messaging and service positioning.',
      },
    ],
    technologies: ['Content Strategy', 'Campaign Analytics', 'Copywriting', 'Social Media'],
  },
  {
    id: 'pdam-pemalang',
    company: 'PDAM Pemalang',
    role: {
      id: 'IoT & IT Support Intern',
      en: 'IoT & IT Support Intern',
    },
    type: { id: 'Magang / Kerja Praktik', en: 'Internship' },
    period: { id: 'Juli – Agustus 2025', en: 'July – August 2025' },
    location: 'Pemalang, Jawa Tengah',
    summary: {
      id: 'Menjaga kelancaran operasional IT harian sekaligus merancang dan menguji sistem pemantauan kelayakan air berbasis IoT (WATRIC) menggunakan mikrokontroler ESP32 dan Firebase.',
      en: 'Maintained daily IT operations while designing and testing an ESP32-based IoT water-feasibility monitoring system (WATRIC) integrated with Firebase.',
    },
    highlights: [
      {
        id: 'Membangun perangkat pemantauan kualitas air berbasis ESP32 dengan sensor pH, suhu, dan TDS yang mengirim data real-time ke Firebase dan dashboard web.',
        en: 'Built an ESP32 water-quality monitoring node with pH, temperature, and TDS sensors streaming real-time data to Firebase and web dashboards.',
      },
      {
        id: 'Menetapkan aturan klasifikasi kelayakan air (pH 6,5–8,5; suhu 25–30°C; TDS < 500 ppm) serta melakukan kalibrasi, troubleshooting, dan pemeliharaan perangkat.',
        en: 'Configured water-feasibility threshold rules (pH 6.5–8.5; 25–30°C; TDS < 500 ppm) and handled sensor calibration, troubleshooting, and maintenance.',
      },
      {
        id: 'Mendukung operasional IT harian dan pelaporan berbasis rentang tanggal.',
        en: 'Supported daily IT operations and date-range monitoring report exports.',
      },
    ],
    technologies: ['ESP32', 'C++/Arduino', 'Firebase', 'pH/TDS/Temp Sensors', 'HTTP', 'IT Support'],
  },
];
