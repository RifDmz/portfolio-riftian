import type { LocalizedText } from '../context/LanguageContext';

export interface PublicationItem {
  id: string;
  category: 'journal' | 'feature' | 'language';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  publisher: string;
  year: string;
  citation?: string;
  doi?: string;
  url?: string;
  highlights: LocalizedText[];
}

export const publicationsAndCredentials: PublicationItem[] = [
  {
    id: 'pub-smart-egg',
    category: 'journal',
    categoryLabel: { id: 'Publikasi Jurnal Ilmiah', en: 'Scientific Journal Publication' },
    title: {
      id: 'Inovasi Penetas Telur Cerdas Berbasis IoT sebagai Strategi Pemberdayaan dan Kemandirian Ekonomi Perempuan di Desa Muntang',
      en: 'IoT-Based Smart Egg Incubator Innovation as a Women’s Economic Empowerment Strategy in Desa Muntang',
    },
    publisher: 'Jurnal Masyarakat Madani Indonesia, Vol. 5, No. 1, pp. 33–43',
    year: '2026',
    citation:
      'D. Aldo, Y. S. R. Nur, A. D. Kurniawati, A. N. Hidayat, D. Syahputra, F. B. U. Fathan, I. Maulana, and R. D. Adriano (2026).',
    doi: '10.59025/a95a4s30',
    url: 'https://doi.org/10.59025/a95a4s30',
    highlights: [
      {
        id: 'Peningkatan pemahaman peserta dari 46% menjadi 91% pascapelatihan.',
        en: 'Participant comprehension rose from 46% to 91% post-training.',
      },
      {
        id: 'Tingkat kepuasan peserta mencapai 3,69 / 4,00.',
        en: 'Participant satisfaction score reached 3.69 / 4.00.',
      },
    ],
  },
  {
    id: 'feature-watric',
    category: 'feature',
    categoryLabel: { id: 'Publikasi Proyek Kampus', en: 'University Feature Publication' },
    title: {
      id: 'WATRIC — Sistem Pemantauan Kelayakan Air Berbasis IoT (ESP32, Flutter & Firebase)',
      en: 'WATRIC — IoT Water Feasibility Monitoring System (ESP32, Flutter & Firebase)',
    },
    publisher: 'Informatika Telkom University Purwokerto',
    year: 'Januari 2026',
    highlights: [
      {
        id: 'Dipublikasikan secara resmi oleh Program Studi Informatika Telkom University sebagai proyek unggulan mahasiswa.',
        en: 'Officially featured by Telkom University Informatics as a highlighted student engineering project.',
      },
      {
        id: 'Dikembangkan bersama tim 5 orang dengan peran Project Manager hingga serah terima solusi.',
        en: 'Delivered with a 5-person team serving as Project Manager from planning to final rollout.',
      },
    ],
  },
  {
    id: 'lang-toefl',
    category: 'language',
    categoryLabel: { id: 'Kompetensi Bahasa', en: 'Language Proficiency' },
    title: {
      id: 'English Proficiency (TOEFL Score: 460) & Bahasa Indonesia (Native)',
      en: 'English Proficiency (TOEFL Score: 460) & Indonesian (Native)',
    },
    publisher: 'Tercatat pada CV Resmi',
    year: '2026',
    highlights: [
      {
        id: 'Mampu membaca dokumentasi teknis, API reference, dan menulis dokumentasi perangkat lunak dwibahasa (ID/EN).',
        en: 'Comfortable reading technical specs, API references, and writing bilingual (ID/EN) software documentation.',
      },
    ],
  },
];
