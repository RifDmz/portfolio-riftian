import type { LocalizedText } from '../context/LanguageContext';

export interface ProfileData {
  name: string;
  shortName: string;
  headline: LocalizedText;
  subHeadline: LocalizedText;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  cvUrl: string;
  photoUrl: string;
  summary: LocalizedText;
  aboutParagraphs: LocalizedText[];
  softSkills: LocalizedText[];
  aboutHighlights: {
    label: LocalizedText;
    value: LocalizedText;
  }[];
  education: {
    degree: LocalizedText;
    institution: string;
    period: LocalizedText;
    gpa: string;
    studyDuration: LocalizedText;
    highlights: LocalizedText[];
  };
  organizations: {
    role: LocalizedText;
    org: string;
    period: string;
    detail: LocalizedText;
  }[];
}

export const profile: ProfileData = {
  name: 'Riftian Dimas Adriano, S.Kom.',
  shortName: 'Riftian Dimas',
  headline: {
    id: 'Fullstack & Mobile App Developer',
    en: 'Fullstack & Mobile App Developer',
  },
  subHeadline: {
    id: 'Integrasi Sistem · Rekayasa Database · Aplikasi Mobile Flutter · Solusi IoT',
    en: 'System Integration · Database Engineering · Flutter Mobile Apps · IoT Solutions',
  },
  location: 'Cirebon, Indonesia',
  email: 'riftiandimas27@gmail.com',
  phone: '+62 882-1491-0467',
  linkedin: 'https://www.linkedin.com/in/rifdmz/',
  github: 'https://github.com/RifDmz',
  cvUrl: './assets/cv/CV_Riftian_Dimas_Adriano.pdf',
  photoUrl: './assets/profile/riftian-portrait.jpg',
  summary: {
    id: 'Lulusan S1 Informatika Telkom University Purwokerto (IPK 3,82/4,00; lulus 7 semester) yang berpengalaman membangun aplikasi web fullstack, ekosistem sistem internal rumah sakit (RSPC-BURN & EMR/SIMRS), aplikasi mobile Flutter offline-first, integrasi REST API & database relasional/cloud, serta sistem IoT real-time. Fokus menerjemahkan kebutuhan operasional bisnis menjadi solusi perangkat lunak yang stabil, terukur, dan mudah dipelihara.',
    en: 'Informatics graduate from Telkom University Purwokerto (GPA 3.82/4.00; completed in 7 semesters) experienced in fullstack web engineering, hospital internal ecosystems (RSPC-BURN & EMR/SIMRS), offline-first Flutter mobile apps, REST API & relational/cloud databases, and real-time IoT systems. Dedicated to translating operational needs into reliable, scalable, maintainable software.',
  },
  aboutParagraphs: [
    {
      id: 'Berbekal latar belakang S1 Informatika di Telkom University Purwokerto dengan IPK 3,82 dan masa studi 7 semester, saya memfokuskan karier pada rekayasa perangkat lunak end-to-end—mulai dari analisis kebutuhan pengguna, perancangan skema database, pengembangan backend dan antarmuka web/mobile, hingga pengujian dan deployment.',
      en: 'Backed by a B.Sc. in Informatics from Telkom University Purwokerto (GPA 3.82 in 7 semesters), I specialize in end-to-end software engineering—spanning requirement analysis, database modeling, backend & web/mobile development, testing, and production deployment.',
    },
    {
      id: 'Pengalaman langsung di RS Pelabuhan Cirebon (IHC) mengasah ketelitian saya dalam membangun sistem operasional berskala institusi—mulai dari kontrol akses berbasis peran (RBAC), integrasi API pegawai SIMPERS, hingga pengembangan modul Rekam Medis Elektronik (OK, Hemodialisa, dan Gizi) pada PHP Native dan Oracle Database. Di luar itu, saya mendirikan KonsulTask serta menangani berbagai proyek aplikasi Flutter dan pemantauan IoT sebagai vendor independen.',
      en: 'Hands-on experience at RS Pelabuhan Cirebon (IHC) sharpened my discipline in mission-critical operational systems—including role-based access control (RBAC), SIMPERS employee API integration, and EMR/SIMRS clinical modules (Operating Room, Hemodialysis, and Nutrition) on Native PHP and Oracle Database. Beyond healthcare, I founded KonsulTask and delivered Flutter mobile apps and real-time IoT platforms as an independent vendor.',
    },
    {
      id: 'Saya memiliki ketertarikan mendalam pada arsitektur sistem, integrasi hardware–software, Internet of Things (IoT), pengolahan data, serta penerapan AI praktis untuk otomatisasi alur kerja bisnis—selalu memprioritaskan keandalan, keamanan data, dan kemudahan penggunaan.',
      en: 'I am deeply interested in system architecture, hardware–software integration, Internet of Things (IoT), data engineering, and practical AI for workflow automation—always prioritizing reliability, data security, and human-centered usability.',
    },
  ],
  softSkills: [
    { id: 'Analisis Kebutuhan Bisnis', en: 'Business Requirement Analysis' },
    { id: 'Arsitektur Sistem & DB', en: 'System & DB Architecture' },
    { id: 'Manajemen Proyek (PM)', en: 'Project Management' },
    { id: 'Komunikasi Lintas Tim', en: 'Cross-Team Collaboration' },
    { id: 'Dokumentasi Teknis (SKPL/SPO)', en: 'Technical Documentation' },
    { id: 'Problem Solving Lapangan', en: 'Field Troubleshooting' },
  ],
  aboutHighlights: [
    {
      label: { id: 'Pendidikan', en: 'Education' },
      value: { id: 'S1 Informatika · IPK 3,82 (7 Smt)', en: 'B.Sc. Informatics · GPA 3.82 (7 Sem)' },
    },
    {
      label: { id: 'Fokus Rekayasa', en: 'Engineering Focus' },
      value: { id: 'Fullstack Web, Flutter Mobile, API & IoT', en: 'Fullstack Web, Flutter Mobile, API & IoT' },
    },
    {
      label: { id: 'Domisili', en: 'Location' },
      value: { id: 'Cirebon, Jawa Barat · Open to On-Site / Remote', en: 'Cirebon, West Java · Open to On-Site / Remote' },
    },
    {
      label: { id: 'Publikasi Ilmiah', en: 'Publication' },
      value: { id: '1 Jurnal Nasional · DOI 10.59025/a95a4s30', en: '1 National Journal · DOI 10.59025/a95a4s30' },
    },
  ],
  education: {
    degree: {
      id: 'S1 Informatika (S.Kom.)',
      en: 'B.Sc. in Informatics (S.Kom.)',
    },
    institution: 'Telkom University Purwokerto',
    period: {
      id: 'September 2022 – Januari 2026',
      en: 'September 2022 – January 2026',
    },
    gpa: '3,82 / 4,00',
    studyDuration: {
      id: 'Lulus dalam 7 Semester (lebih cepat 1 semester dari masa studi normal)',
      en: 'Graduated in 7 Semesters (1 semester ahead of standard schedule)',
    },
    highlights: [
      {
        id: 'Mata kuliah inti relevan: Rekayasa Perangkat Lunak, Pemrograman Mobile, Sistem Basis Data, Internet of Things, dan Pengantar Machine Learning.',
        en: 'Relevant core coursework: Software Engineering, Mobile Programming, Database Systems, Internet of Things, and Introduction to Machine Learning.',
      },
      {
        id: 'Memimpin tim pengembangan proyek WATRIC (dipublikasikan oleh Informatika Telkom University, Januari 2026) dan MASKUY (Taman Mas Kemambang).',
        en: 'Led the WATRIC project team (featured by Telkom University Informatics, January 2026) and MASKUY (Taman Mas Kemambang).',
      },
      {
        id: 'Terlibat aktif dalam pengabdian masyarakat berbasis teknologi IoT di Desa Muntang yang menghasilkan publikasi jurnal ber-DOI.',
        en: 'Contributed to IoT-based community empowerment in Desa Muntang resulting in a DOI-indexed journal publication.',
      },
    ],
  },
  organizations: [
    {
      role: { id: 'Staff Departemen PSDM', en: 'Staff, Human Resource Development (PSDM)' },
      org: 'BEM FIF — Telkom University Purwokerto',
      period: 'Jan – Des 2024',
      detail: {
        id: 'Koordinasi pengembangan kader internal fakultas; bertugas sebagai PDD pada INFECTION (orientasi mahasiswa) serta Koordinator Acara pada program kepemimpinan LKMM.',
        en: 'Managed internal member development for the faculty student body; served on Publication/Documentation for INFECTION orientation and Event Coordinator for LKMM leadership training.',
      },
    },
    {
      role: { id: 'Event Organizer & Ketua Panitia (AFT)', en: 'Event Organizer & Head of Committee (AFT)' },
      org: 'Telkom University Purwokerto Esports',
      period: 'Jan – Des 2025',
      detail: {
        id: 'Mengelola run-of-show operasional turnamen, menjadi caster pada 4 turnamen utama (SWS, AFT, SWS2, TUPEC), memimpin AFT sebagai ketua panitia, dan mengoordinasi tim caster TUPEC.',
        en: 'Managed tournament live operations, casted four major events (SWS, AFT, SWS2, TUPEC), led AFT as head of committee, and coordinated casters for TUPEC.',
      },
    },
  ],
};
