import type { LocalizedText } from '../context/LanguageContext';

export type ProjectGroup =
  | 'rspc-burn'
  | 'enterprise'
  | 'mobile'
  | 'iot'
  | 'product-vendor';

export type VisualBadgeType = 'real-ss' | 'dummy-ss' | 'mockup' | 'hardware';

export interface ProjectVisual {
  src?: string;
  caption: LocalizedText;
  badge: VisualBadgeType;
  aspect?: 'desktop' | 'mobile' | 'photo';
}

export interface ArchNode {
  label: string;
  sublabel?: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  shortTitle: LocalizedText;
  tagline: LocalizedText;
  group: ProjectGroup;
  groupLabel: LocalizedText;
  period: string;
  role: LocalizedText;
  clientOrOrg: string;
  techStack: string[];
  repoUrl?: string;
  repoStatus?: LocalizedText;
  liveUrl?: string;
  apkDriveLabel?: string;
  apkDriveUrl?: string;
  metrics?: LocalizedText[];
  visuals: ProjectVisual[];
  architecture: {
    summary: LocalizedText;
    flow: ArchNode[];
  };
  overview: LocalizedText;
  problemStatement: LocalizedText;
  objectives: LocalizedText[];
  responsibilities: LocalizedText[];
  keyFeatures: LocalizedText[];
  challengesAndSolutions: {
    challenge: LocalizedText;
    solution: LocalizedText;
  }[];
  businessImpact: LocalizedText[];
  lessonsLearned: LocalizedText[];
}

export const projects: ProjectItem[] = [
  // =========================================================================
  // A. RSPC-BURN ECOSYSTEM (3 SEPARATE APPLICATIONS)
  // =========================================================================
  {
    slug: 'sidakk',
    name: 'SIDAKK',
    shortTitle: {
      id: 'SIDAKK — Sistem Informasi & Aplikasi Komite Keperawatan',
      en: 'SIDAKK — Nursing Committee Credentialing System',
    },
    tagline: {
      id: 'Sistem kredensial tenaga keperawatan dengan RBAC, verifikasi bertingkat, dan manajemen asesmen kompetensi.',
      en: 'Nursing credentialing platform with RBAC, multi-tier verification workflows, and competency assessment management.',
    },
    group: 'rspc-burn',
    groupLabel: { id: 'Ekosistem RSPC-BURN', en: 'RSPC-BURN Ecosystem' },
    period: '2026',
    role: { id: 'Software Development Intern (Fullstack PHP)', en: 'Software Development Intern (Fullstack PHP)' },
    clientOrOrg: 'RS Pelabuhan Cirebon (IHC)',
    techStack: ['PHP Native 8.x', 'MySQL / MariaDB', 'JavaScript', 'RBAC', 'CSS3', 'Apache LAN'],
    repoStatus: { id: 'Private Internal RS (rifqiabdi/rspc-burn)', en: 'Private Hospital Repo (rifqiabdi/rspc-burn)' },
    metrics: [
      { id: 'Role-Based Access Control bertingkat', en: 'Multi-tier Role-Based Access Control' },
      { id: 'Finalisasi & audit berkas kredensial digital', en: 'Digital credential file audit & finalization' },
    ],
    visuals: [
      {
        src: './assets/projects/sidakk-app.png',
        caption: {
          id: 'Dashboard fasilitator pengelolaan kredensial & penerbitan SK pada prototipe lokal (100% data simulasi fiktif).',
          en: 'Facilitator dashboard for nursing credentialing & SK issuance captured locally (100% fictitious demo data).',
        },
        badge: 'dummy-ss',
        aspect: 'desktop',
      },
      {
        src: './assets/projects/rspc-burn-portal.png',
        caption: {
          id: 'Portal RSPC-BURN sebagai titik masuk terpadu menuju SIDAKK, SIRAJIN, dan SIPPI di LAN rumah sakit.',
          en: 'RSPC-BURN unified intranet portal launching SIDAKK, SIRAJIN, and SIPPI.',
        },
        badge: 'real-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi web PHP Native dengan pemisahan layer routing, modul verifikasi bertingkat, penyimpanan dokumen lokal terisolasi, dan cron job finalisasi status.',
        en: 'Native PHP web architecture with isolated routing, tiered approval workflows, protected document storage, and scheduled finalization jobs.',
      },
      flow: [
        { label: 'Portal RSPC-BURN', sublabel: 'Intranet Hub' },
        { label: 'SIDAKK Auth & RBAC', sublabel: 'Perawat / Mitra Bestari / Komite' },
        { label: 'PHP Native Engine', sublabel: 'Verifikasi & Asesmen' },
        { label: 'MySQL + Local Storage', sublabel: 'Berkas & Audit Log' },
      ],
    },
    overview: {
      id: 'SIDAKK adalah aplikasi internal dalam ekosistem RSPC-BURN di RS Pelabuhan Cirebon untuk mendigitalisasi proses kredensial tenaga keperawatan, mulai dari pengajuan berkas, asesmen kompetensi klinis, verifikasi berjenjang, hingga pengesahan kewenangan klinis.',
      en: 'SIDAKK is an internal application within the RSPC-BURN ecosystem at RS Pelabuhan Cirebon that digitalizes nursing credentialing—from document submission and competency assessment to multi-tier verification and clinical privilege approval.',
    },
    problemStatement: {
      id: 'Pengelolaan berkas kredensial dan alur persetujuan lintas peran di Komite Keperawatan sebelumnya masih bergantung pada dokumen manual yang sulit dilacak status verifikasinya serta rawan keterlambatan pembaruan masa berlaku.',
      en: 'Managing credentialing dossiers and cross-role approvals manually made verification status difficult to track and risked delayed privilege renewals.',
    },
    objectives: [
      { id: 'Menerapkan kontrol akses berbasis peran (RBAC) yang ketat antar-pemohon, asesor, dan fasilitator Komite Keperawatan.', en: 'Enforce strict Role-Based Access Control (RBAC) across applicants, assessors, and Nursing Committee facilitators.' },
      { id: 'Menyediakan alur verifikasi dan persetujuan bertingkat yang transparan dan mudah diaudit.', en: 'Provide transparent, auditable multi-tier verification and approval workflows.' },
      { id: 'Memusatkan pengelolaan dokumen kredensial dan hasil asesmen kompetensi di jaringan lokal (LAN) yang aman.', en: 'Centralize credential documents and competency assessments securely on the hospital intranet.' },
    ],
    responsibilities: [
      { id: 'Mengembangkan alur autentikasi, manajemen peran pengguna (RBAC), dan modul pengajuan/verifikasi berkas.', en: 'Developed authentication, role-based access control, and document submission/verification modules.' },
      { id: 'Mengintegrasikan tautan dan standar tampilan dengan ekosistem portal RSPC-BURN serta pengujian skenario UAT.', en: 'Integrated portal entry points with RSPC-BURN and executed UAT verification scenarios.' },
      { id: 'Menjaga pemisahan berkas konfigurasi dan penyimpanan runtime agar data sensitif rumah sakit tetap di luar repositori kode.', en: 'Maintained strict separation of runtime configs and storage outside source control.' },
    ],
    keyFeatures: [
      { id: 'Role-Based Access Control (RBAC) untuk setiap tahapan Komite Keperawatan.', en: 'Granular Role-Based Access Control (RBAC) per Nursing Committee stage.' },
      { id: 'Alur verifikasi dan persetujuan bertingkat lengkap dengan status progres.', en: 'Multi-level verification and approval pipeline with real-time status tracking.' },
      { id: 'Pengelolaan dokumen kredensial dan pencatatan hasil asesmen kompetensi.', en: 'Structured credential document repository and competency assessment logging.' },
      { id: 'Skrip finalisasi otomatis (`cron_finalize.php`) dan proteksi akses direktori sensitif.', en: 'Automated finalization script (`cron_finalize.php`) and strict directory access protection.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjaga keamanan berkas kredensial dan mencegah akses langsung ke folder penyimpanan atau konfigurasi melalui URL.',
          en: 'Securing sensitive credential documents and preventing direct URL access to storage or configuration directories.',
        },
        solution: {
          id: 'Menerapkan aturan pembatasan routing/htaccess pada direktori sensitif (`app`, `database`, `storage`, `config.php`) serta validasi sesi dan peran di setiap endpoint.',
          en: 'Implemented strict `.htaccess`/router access blocks on sensitive directories (`app`, `database`, `storage`, `config.php`) plus server-side session & role checks on every route.',
        },
      },
      {
        challenge: {
          id: 'Kebutuhan aplikasi berjalan 100% stabil di intranet rumah sakit tanpa ketergantungan CDN internet.',
          en: 'Ensuring 100% reliable operation on the hospital intranet without external internet/CDN dependencies.',
        },
        solution: {
          id: 'Membundel seluruh aset CSS, JavaScript, dan ikon secara lokal agar respons cepat dan bebas gangguan jaringan eksternal.',
          en: 'Bundled all CSS, JavaScript, and icon assets locally for fast, zero-external-dependency execution.',
        },
      },
    ],
    businessImpact: [
      { id: 'Memperjelas jejak audit setiap pengajuan kredensial dan kewenangan klinis keperawatan.', en: 'Established clear audit trails for every nursing credentialing and clinical privilege request.' },
      { id: 'Mengurangi beban administrasi manual Komite Keperawatan dalam memantau kelengkapan dokumen.', en: 'Reduced manual administrative overhead for the Nursing Committee when tracking document completeness.' },
    ],
    lessonsLearned: [
      { id: 'Perancangan izin akses (RBAC) harus dipetakan sejak awal bersama pemangku kepentingan agar alur persetujuan tidak bertabrakan.', en: 'RBAC matrices must be co-designed early with stakeholders to prevent conflicting approval transitions.' },
      { id: 'Pemisahan file konfigurasi (`config.example.php` vs runtime `config.php`) sangat krusial untuk keamanan repositori dan deployment.', en: 'Separating template configs from runtime configs is vital for secure repositories and repeatable deployments.' },
    ],
  },
  {
    slug: 'sirajin',
    name: 'SIRAJIN',
    shortTitle: {
      id: 'SIRAJIN — Sistem Penjadwalan & Insentif Keperawatan',
      en: 'SIRAJIN — Nursing Shift Scheduling & Incentive System',
    },
    tagline: {
      id: 'Pengelolaan jadwal shift 14 ruangan, pertukaran jadwal, perhitungan jam kerja & lembur, analitik insentif, dan integrasi API SIMPERS.',
      en: '14-ward nursing shift scheduling, shift swaps, working-hour & overtime calculations, incentive analytics, and SIMPERS API integration.',
    },
    group: 'rspc-burn',
    groupLabel: { id: 'Ekosistem RSPC-BURN', en: 'RSPC-BURN Ecosystem' },
    period: '2026',
    role: { id: 'Software Development Intern (Fullstack PHP & API)', en: 'Software Development Intern (Fullstack PHP & API)' },
    clientOrOrg: 'RS Pelabuhan Cirebon (IHC)',
    techStack: ['PHP Native 8.x', 'MySQL / MariaDB', 'REST API (SIMPERS)', 'JavaScript', 'Analytics', 'Apache LAN'],
    repoStatus: { id: 'Private Internal RS (rifqiabdi/rspc-burn)', en: 'Private Hospital Repo (rifqiabdi/rspc-burn)' },
    metrics: [
      { id: 'Cakupan 14 ruangan pelayanan keperawatan', en: 'Covers 14 hospital nursing wards' },
      { id: 'Integrasi langsung API SIMPERS untuk data pegawai', en: 'Direct SIMPERS API integration for employee master data' },
    ],
    visuals: [
      {
        src: './assets/projects/sirajin-app.png',
        caption: {
          id: 'Dashboard utama SIRAJIN mengelola jadwal 14 ruangan, analitik beban kerja, dan rekap insentif (data presentasi fiktif).',
          en: 'SIRAJIN main dashboard managing 14-ward rosters, workload analytics, and incentive recaps (fictitious presentation data).',
        },
        badge: 'dummy-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi penjadwalan & kalkulasi insentif berbasis PHP Native yang menarik data master pegawai dari API SIMPERS lalu menyinkronkan jadwal 14 ruangan ke modul rekapitulasi dan analitik.',
        en: 'Native PHP scheduling and incentive engine consuming employee master data from the SIMPERS REST API and synchronizing 14-ward shift rosters into overtime and incentive analytics.',
      },
      flow: [
        { label: 'API SIMPERS', sublabel: 'Master Data Pegawai' },
        { label: 'SIRAJIN Core', sublabel: 'Jadwal 14 Ruangan & Tukar Shift' },
        { label: 'Calculation Engine', sublabel: 'Jam Kerja, Lembur & Insentif' },
        { label: 'Rekap & Analitik', sublabel: 'Unit / SDM / Keuangan' },
      ],
    },
    overview: {
      id: 'SIRAJIN adalah sistem internal RS Pelabuhan Cirebon dalam ekosistem RSPC-BURN untuk menyusun jadwal dinas keperawatan di 14 ruangan, mengelola pengajuan tukar shift, menghitung jam kerja serta kelebihan jam kerja secara otomatis, hingga menghasilkan rekap insentif dan analitik.',
      en: 'SIRAJIN is an internal RS Pelabuhan Cirebon system under RSPC-BURN managing nursing shift rosters across 14 hospital wards, shift-swap approvals, automated working-hour & overtime tracking, and incentive analytics.',
    },
    problemStatement: {
      id: 'Penyusunan jadwal dinas dari 14 ruangan (IGD, ICU, Kamar Operasi, Dialisis, VK, dll.) yang sebelumnya berbasis file spreadsheet terpisah menyulitkan validasi bentrok jadwal, pelacakan tukar shift, dan rekapitulasi kelebihan jam kerja/insentif setiap bulan.',
      en: 'Managing shift schedules across 14 separate ward spreadsheets made conflict checks, shift-swap tracking, and monthly overtime/incentive reconciliation slow and error-prone.',
    },
    objectives: [
      { id: 'Menyatukan pengelolaan jadwal dinas dari 14 ruangan dalam satu sistem terpusat.', en: 'Unify shift scheduling across all 14 hospital wards in one centralized platform.' },
      { id: 'Menyediakan alur pertukaran jadwal yang terverifikasi serta perhitungan otomatis jam kerja, lembur, dan insentif.', en: 'Enable verified shift-swap workflows and automated working-hour, overtime, and incentive calculation.' },
      { id: 'Menghilangkan input ganda data pegawai melalui integrasi API SIMPERS.', en: 'Eliminate duplicate employee data entry via SIMPERS API integration.' },
    ],
    responsibilities: [
      { id: 'Mengembangkan modul penjadwalan lintas 14 ruangan, alur pertukaran jadwal, dan perhitungan jam kerja/kelebihan jam kerja.', en: 'Built multi-ward scheduling modules, shift-swap workflows, and automated hour/overtime calculators.' },
      { id: 'Mengimplementasikan integrasi REST API dengan sistem SIMPERS untuk sinkronisasi data pegawai dan rekapitulasi.', en: 'Implemented REST API integration with SIMPERS for employee master sync and payroll recap.' },
      { id: 'Menyusun tampilan dashboard analitik dan memvalidasi perhitungan bersama tim keperawatan.', en: 'Designed analytics summaries and validated calculation rules with nursing supervisors.' },
    ],
    keyFeatures: [
      { id: 'Pengelolaan jadwal shift terpadu untuk 14 ruangan pelayanan (IGD, ICU, OK, Penata Anestesi, CSSD, Dialisis, VK, Klinik, dll.).', en: 'Unified shift roster management across 14 clinical wards (ER, ICU, OR, Dialysis, CSSD, Clinics, etc.).' },
      { id: 'Mekanisme pengajuan dan persetujuan pertukaran jadwal (shift swap) antar-perawat.', en: 'Structured shift-swap request and supervisor approval workflow.' },
      { id: 'Perhitungan otomatis total jam kerja, kelebihan jam kerja (lembur), dan estimasi insentif.', en: 'Automated total working hours, overtime tracking, and incentive calculations.' },
      { id: 'Integrasi API SIMPERS untuk sinkronisasi data pegawai tanpa input ulang manual.', en: 'SIMPERS API integration keeping employee rosters automatically in sync.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Variasi pola shift dan aturan perhitungan jam kerja yang berbeda di tiap ruangan (mis. IGD 24 jam vs Klinik).',
          en: 'Varying shift patterns and working-hour rules across different clinical wards (e.g., 24-hour ER vs outpatient clinics).',
        },
        solution: {
          id: 'Membuat konfigurasi aturan shift yang terstruktur per unit ruangan sehingga mesin perhitungan tetap konsisten dan mudah disesuaikan.',
          en: 'Modeled unit-aware shift configurations so the calculation engine remains consistent yet adaptable per ward.',
        },
      },
      {
        challenge: {
          id: 'Menjaga konsistensi identitas pegawai antara sistem penjadwalan dan sistem kepegawaian (SIMPERS).',
          en: 'Maintaining consistent employee identities between scheduling and the HR system (SIMPERS).',
        },
        solution: {
          id: 'Menghubungkan SIRAJIN ke API SIMPERS sebagai sumber kebenaran tunggal (*single source of truth*) data pegawai.',
          en: 'Connected SIRAJIN directly to the SIMPERS API as the single source of truth for employee records.',
        },
      },
    ],
    businessImpact: [
      { id: 'Mempercepat proses rekapitulasi jadwal dan perhitungan insentif bulanan lintas 14 ruangan.', en: 'Accelerated monthly schedule reconciliation and incentive calculations across 14 wards.' },
      { id: 'Meningkatkan transparansi distribusi beban kerja dan pertukaran shift bagi kepala ruangan dan SDM.', en: 'Improved transparency of workload distribution and shift swaps for ward heads and HR.' },
    ],
    lessonsLearned: [
      { id: 'Integrasi API antarsistem jauh lebih hemat waktu dan minim error dibandingkan sinkronisasi impor Excel manual.', en: 'Direct API integration prevents drift and saves far more effort than recurring manual spreadsheet imports.' },
      { id: 'Aturan kalkulasi finansial/insentif memerlukan pengujian kasus tepi (*edge cases*) bersama pengguna sebelum dirilis.', en: 'Financial/incentive rule engines require rigorous edge-case testing with domain users before rollout.' },
    ],
  },
  {
    slug: 'sippi',
    name: 'SIPPI',
    shortTitle: {
      id: 'SIPPI — Sistem Informasi Pencegahan dan Pengendalian Infeksi',
      en: 'SIPPI — Infection Prevention & Control Information System',
    },
    tagline: {
      id: 'Aplikasi web internal RS Pelabuhan Cirebon berbasis PHP Native & PDO SQLite untuk observasi, audit, dan pelaporan terpadu PPI.',
      en: 'Internal RS Pelabuhan Cirebon web application built on PHP Native & PDO SQLite for IPC surveillance, audits, and reporting.',
    },
    group: 'rspc-burn',
    groupLabel: { id: 'Ekosistem RSPC-BURN', en: 'RSPC-BURN Ecosystem' },
    period: '2026',
    role: { id: 'Software Development Intern (Fullstack PHP & SQLite)', en: 'Software Development Intern (Fullstack PHP & SQLite)' },
    clientOrOrg: 'RS Pelabuhan Cirebon (IHC)',
    techStack: ['PHP Native 8.2+', 'PDO SQLite', 'HTML5 / CSS3', 'JavaScript', 'Apache LAN'],
    repoStatus: { id: 'Private Internal RS (DB lokal dikecualikan dari Git)', en: 'Private Hospital Repo (Local DB excluded from Git)' },
    metrics: [
      { id: 'Zero-MySQL setup (PDO SQLite terenkapsulasi)', en: 'Zero-MySQL deployment via encapsulated PDO SQLite' },
      { id: 'Terverifikasi lokal di Apache XAMPP & Portal RSPC-BURN', en: 'Locally verified on Apache XAMPP & RSPC-BURN Portal' },
    ],
    visuals: [
      {
        src: './assets/projects/sippi-app.png',
        caption: {
          id: 'Dashboard utama SIPPI menampilkan modul Observasi, Audit Lingkungan, Kepatuhan APD, Surveilans Harian, dan Ringkasan Bundle (database uji bersih, 0 data pasien asli).',
          en: 'SIPPI main dashboard featuring Observation, Environmental Audit, PPE Compliance, Daily Surveillance, and Bundle Summary (clean test DB, 0 real patient data).',
        },
        badge: 'dummy-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi web internal berbasis PHP Native 8.2+ dengan PDO SQLite tanpa ketergantungan MySQL, diinisialisasi lewat skrip `init_database.php` dan dipisahkan antara direktori publik (`public/`) dan penyimpanan database (`storage/`).',
        en: 'Self-contained PHP 8.2+ & PDO SQLite web application requiring no MySQL server, initialized via `init_database.php` with strict separation between `public/` webroot and `storage/` database directory.',
      },
      flow: [
        { label: 'Portal RSPC-BURN', sublabel: 'Alias /sippi -> public/' },
        { label: 'Akses Pengguna', sublabel: 'Akun Petugas Terpisah' },
        { label: 'Modul PPI', sublabel: 'Observasi, Audit & Pelaporan' },
        { label: 'PDO SQLite', sublabel: 'storage/ terisolasi' },
      ],
    },
    overview: {
      id: 'Berdasarkan dokumentasi resmi proyek (`README.md` SIPPI RSPC), SIPPI (Sistem Informasi Pencegahan dan Pengendalian Infeksi) adalah aplikasi web internal RS Pelabuhan Cirebon berbasis PHP Native + PDO SQLite dengan identitas visual IHC (putih, biru navy, hijau IHC) untuk mendukung observasi, audit, dan pelaporan PPI secara terpadu pada jaringan lokal rumah sakit.',
      en: 'Per official project documentation (`README.md`), SIPPI (Infection Prevention & Control Information System) is an internal RS Pelabuhan Cirebon web app built with Native PHP + PDO SQLite featuring IHC visual standards to support unified IPC observation, audit, and reporting on the hospital intranet.',
    },
    problemStatement: {
      id: 'Unit PPI memerlukan aplikasi internal ringan yang dapat diuji dan dijalankan cepat di jaringan lokal rumah sakit tanpa konfigurasi server database berat, sambil tetap menjaga isolasi data dan pemisahan akun petugas.',
      en: 'The IPC unit needed a lightweight internal web application deployable on the hospital intranet without heavy database server overhead, while enforcing data isolation and individual staff accounts.',
    },
    objectives: [
      { id: 'Menyediakan aplikasi web PPI siap uji yang mendukung observasi, audit, dan pelaporan terpadu.', en: 'Deliver a test-ready IPC web application supporting unified observation, audit, and reporting.' },
      { id: 'Memastikan kemudahan instalasi lokal menggunakan PHP 8.2+ dan PDO SQLite tanpa ketergantungan MySQL.', en: 'Ensure streamlined local installation using PHP 8.2+ and PDO SQLite with zero MySQL dependency.' },
      { id: 'Menjaga keamanan data sensitif dengan memisahkan akun petugas serta mengecualikan berkas database lokal dari repositori kode.', en: 'Protect sensitive hospital records via separate staff accounts and strict exclusion of local databases from Git.' },
    ],
    responsibilities: [
      { id: 'Membangun dan mengintegrasikan SIPPI ke dalam portal RSPC-BURN (`sippi/public/`) beserta skrip inisialisasi database (`init_database.php`).', en: 'Built and integrated SIPPI into the RSPC-BURN portal (`sippi/public/`) along with safe database initialization (`init_database.php`).' },
      { id: 'Menyusun dokumentasi instalasi, migrasi/validasi, dan catatan pengujian lokal (`README.md`, `CATATAN_PENGUJIAN.md`).', en: 'Authored installation, migration/validation, and local testing documentation (`README.md`, `CATATAN_PENGUJIAN.md`).' },
      { id: 'Memverifikasi manajemen akun administrator dan akses petugas terpisah dalam skala uji lokal.', en: 'Verified administrator activation and per-user staff account management in local test runs.' },
    ],
    keyFeatures: [
      { id: 'Modul Observasi & Audit PPI serta Pelaporan Terpadu sesuai alur kerja unit.', en: 'IPC Observation, Audit, and Unified Reporting modules aligned with unit workflows.' },
      { id: 'Manajemen Akses Pengguna dengan akun petugas terpisah (tidak berbagi satu akun admin).', en: 'User Access Management with individual staff accounts rather than shared credentials.' },
      { id: 'Arsitektur PHP Native + PDO SQLite yang ringan dan mendukung penulisan bersamaan skala uji.', en: 'Lightweight Native PHP + PDO SQLite architecture supporting concurrent local test writes.' },
      { id: 'Skrip `init_database.php` aman yang menolak menimpa database yang sudah ada.', en: 'Safe `init_database.php` bootstrapper that refuses to overwrite existing databases.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Risiko kebocoran data observasi historis apabila berkas database lokal ikut masuk ke repositori Git.',
          en: 'Risk of leaking historical observation data if local SQLite files were accidentally committed to Git.',
        },
        solution: {
          id: 'Menerapkan aturan `.gitignore` ketat pada folder `storage/` dan menyediakan inisialisasi database kosong terpisah untuk pengujian/deployment baru.',
          en: 'Enforced strict `.gitignore` rules on `storage/` and provided a clean empty-database initializer for fresh test/deployment setups.',
        },
      },
    ],
    businessImpact: [
      { id: 'Menghasilkan versi siap uji yang terverifikasi di lingkungan XAMPP/Apache lokal dan terhubung langsung dari portal RSPC-BURN.', en: 'Delivered a locally verified test-ready release accessible directly from the RSPC-BURN portal.' },
      { id: 'Memperjelas batas antara kesiapan uji lokal dengan tahapan pengesahan produksi (SSO, pembatasan per ruangan, dan backup/restore).', en: 'Established transparent boundaries between local test readiness and production sign-off prerequisites.' },
    ],
    lessonsLearned: [
      { id: 'Kejujuran status sistem (*test-ready* vs *clinical production*) dan isolasi data pasien adalah fondasi etika rekayasa perangkat lunak kesehatan.', en: 'Clear release-readiness labeling and strict patient-data isolation are non-negotiable in healthcare software engineering.' },
    ],
  },

  // =========================================================================
  // B. EMR / SIMRS RS PELABUHAN CIREBON (OK, HEMODIALISA, GIZI)
  // =========================================================================
  {
    slug: 'emr-simrs',
    name: 'EMR / SIMRS RSPC',
    shortTitle: {
      id: 'EMR / SIMRS RS Pelabuhan Cirebon — Modul OK, Hemodialisa & Gizi',
      en: 'RS Pelabuhan Cirebon EMR / SIMRS — OR, Hemodialysis & Nutrition Modules',
    },
    tagline: {
      id: 'Pengembangan dan pemeliharaan modul rekam medis elektronik berbasis PHP Native dan Oracle Database untuk unit Kamar Operasi (OK), Hemodialisa, dan Gizi.',
      en: 'Development and maintenance of Electronic Medical Record modules on Native PHP & Oracle Database for Operating Room (OK), Hemodialysis, and Nutrition units.',
    },
    group: 'enterprise',
    groupLabel: { id: 'Enterprise Healthcare', en: 'Enterprise Healthcare' },
    period: '2026 – Present',
    role: { id: 'Software Development Intern (PHP Native & Oracle DB)', en: 'Software Development Intern (PHP Native & Oracle DB)' },
    clientOrOrg: 'RS Pelabuhan Cirebon (IHC)',
    techStack: ['PHP Native', 'Oracle Database', 'SQL', 'HTML / CSS / JS', 'Git Collaboration'],
    repoStatus: { id: 'Private Enterprise Repo (agungrachmat/emr_rspc)', en: 'Private Enterprise Repo (agungrachmat/emr_rspc)' },
    metrics: [
      { id: '3 unit layanan klinis utama: OK, Hemodialisa, Gizi', en: '3 core clinical service units: OR, Hemodialysis, Nutrition' },
      { id: 'Integrasi langsung dengan Oracle Database SIMRS', en: 'Direct integration with SIMRS Oracle Database' },
    ],
    visuals: [
      {
        src: './assets/projects/emr-dashboard.png',
        caption: {
          id: 'Tampilan simulasi modul EMR/SIMRS untuk unit Kamar Operasi (OK), Hemodialisa, dan Gizi menggunakan 100% data dummy (0 data pasien asli).',
          en: 'Simulated EMR/SIMRS clinical module view covering Operating Room (OK), Hemodialysis, and Nutrition using 100% dummy data.',
        },
        badge: 'mockup',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi monolitik modular berbasis PHP Native yang terhubung ke Oracle Database terpusat SIMRS, melayani formulir asesmen klinis, CPPT, dan cetak dokumen rekam medis lintas unit.',
        en: 'Modular Native PHP enterprise application connected to a centralized SIMRS Oracle Database serving clinical assessments, progress notes (CPPT), and medical record outputs across hospital units.',
      },
      flow: [
        { label: 'Unit Klinis', sublabel: 'OK · Hemodialisa · Gizi' },
        { label: 'Modul EMR (PHP)', sublabel: 'Asesmen & Validasi Form' },
        { label: 'Oracle Database', sublabel: 'Tabel Transaksi & Master SIMRS' },
        { label: 'KLPCM / Rekap', sublabel: 'Kelengkapan Rekam Medis' },
      ],
    },
    overview: {
      id: 'Proyek kolaborasi tim IT RS Pelabuhan Cirebon dalam mengembangkan dan memelihara sistem Rekam Medis Elektronik (EMR/SIMRS) berbasis PHP Native dan Oracle Database. Kontribusi pribadi difokuskan pada pengembangan dan penyempurnaan modul layanan untuk ruangan Kamar Operasi (OK), Hemodialisa, dan Gizi.',
      en: 'Collaborative RS Pelabuhan Cirebon IT project developing and maintaining the Electronic Medical Record (EMR/SIMRS) platform using Native PHP and Oracle Database, with personal contributions focused on Operating Room (OK), Hemodialysis, and Nutrition (Gizi) clinical workflows.',
    },
    problemStatement: {
      id: 'Setiap unit klinis khusus (Kamar Operasi, Hemodialisa, dan Gizi) memiliki standar formulir asesmen dan validasi data yang berbeda-beda; penyesuaian yang tidak selaras dengan skema Oracle SIMRS berisiko menghambat kelengkapan dokumen rekam medis (KLPCM).',
      en: 'Specialized clinical units (Operating Room, Hemodialysis, and Nutrition) require tailored assessment forms and strict validation; misaligned implementations risk incomplete medical records (KLPCM).',
    },
    objectives: [
      { id: 'Menyediakan modul formulir dan asesmen elektronik yang sesuai alur kerja unit Kamar Operasi (OK), Hemodialisa, dan Gizi.', en: 'Deliver electronic assessment forms aligned with Operating Room (OK), Hemodialysis, and Nutrition unit workflows.' },
      { id: 'Memastikan konsistensi baca/tulis data pada Oracle Database dan integrasi dengan modul SIMRS terkait.', en: 'Ensure reliable Oracle Database read/write consistency and seamless integration with existing SIMRS modules.' },
      { id: 'Menjaga stabilitas kode melalui alur kolaborasi Git bersama tim developer rumah sakit.', en: 'Maintain codebase stability via collaborative Git workflows with the hospital IT team.' },
    ],
    responsibilities: [
      { id: 'Mengembangkan modul Asesmen Kamar Operasi (OK) dan menyesuaikan struktur file/routing pada repositori EMR (`emr_rspc`).', en: 'Developed Operating Room (OK) assessment modules and aligned module structure within the `emr_rspc` codebase.' },
      { id: 'Mendukung pengembangan dan penyesuaian alur data pada modul layanan unit Hemodialisa dan Gizi.', en: 'Supported feature implementation and data-flow refinements across Hemodialysis and Nutrition modules.' },
      { id: 'Melakukan pengujian fungsional pada lingkungan pengembangan lokal (XAMPP) dan kolaborasi pull/commit dengan tim IT RSPC.', en: 'Performed functional validation in local development setups and collaborated via Git with the RSPC IT team.' },
    ],
    keyFeatures: [
      { id: 'Modul Asesmen & Dokumentasi Kamar Operasi (OK) terintegrasi alur pelayanan.', en: 'Operating Room (OK) assessment and clinical documentation workflows.' },
      { id: 'Dukungan pencatatan layanan unit Hemodialisa terhubung ke identitas kunjungan SIMRS.', en: 'Hemodialysis service recording linked to SIMRS visit records.' },
      { id: 'Dukungan pencatatan dan skrining unit Gizi yang terhubung dengan tampilan rekam medis.', en: 'Nutrition unit screening and documentation integrated with medical record views.' },
      { id: 'Koneksi langsung ke Oracle Database menggunakan query terstruktur dan validasi input.', en: 'Direct Oracle Database integration with structured queries and input validation.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Bekerja pada basis kode enterprise besar dengan banyak modul legacy dan keterkaitan tabel Oracle yang kompleks.',
          en: 'Working inside a large legacy enterprise codebase with tightly coupled Oracle database schemas.',
        },
        solution: {
          id: 'Memetakan dependensi tabel dan alur form sebelum melakukan perubahan, serta mengisolasi modul baru agar tidak mengganggu unit klinis lain.',
          en: 'Mapped table dependencies and form lifecycles before modifying code, isolating new modules to avoid regressions in other units.',
        },
      },
    ],
    businessImpact: [
      { id: 'Mendukung kelengkapan dokumentasi digital di tiga unit layanan vital (OK, Hemodialisa, dan Gizi).', en: 'Supported digital medical record completeness across three vital clinical units (OK, Hemodialysis, and Nutrition).' },
      { id: 'Melatih kesiapan rekayasa perangkat lunak pada sistem enterprise berskala besar dengan database Oracle.', en: 'Built production-grade engineering readiness on large enterprise Oracle-backed systems.' },
    ],
    lessonsLearned: [
      { id: 'Di lingkungan enterprise, memahami alur bisnis pengguna (perawat, dokter, ahli gizi) sama pentingnya dengan menguasai query database.', en: 'In enterprise systems, understanding real operator workflows is just as critical as database proficiency.' },
    ],
  },

  // =========================================================================
  // C. KONSULTASK (FOUNDER)
  // =========================================================================
  {
    slug: 'konsultask',
    name: 'KonsulTask',
    shortTitle: {
      id: 'KonsulTask — Internal Operations & Shared Database Dashboard',
      en: 'KonsulTask — Internal Operations & Shared Database Dashboard',
    },
    tagline: {
      id: 'Inisiatif produk sendiri (Founder): dashboard operasional & transparansi transaksi berbasis Supabase untuk koordinasi tim dan mitra.',
      en: 'Founder-led venture product: Supabase-backed internal operations & transaction transparency dashboard for team and partner coordination.',
    },
    group: 'product-vendor',
    groupLabel: { id: 'Founder / Product', en: 'Founder / Product' },
    period: '2026 – Present',
    role: { id: 'Founder & Fullstack Developer', en: 'Founder & Fullstack Developer' },
    clientOrOrg: 'KonsulTask (Own Venture)',
    techStack: ['JavaScript (ES6+)', 'Supabase', 'PostgreSQL', 'HTML5 / CSS3', 'Auth & RLS'],
    repoStatus: { id: 'Private Repo (RifDmz/konsultask-dashboard)', en: 'Private Repo (RifDmz/konsultask-dashboard)' },
    metrics: [
      { id: 'Shared cloud database real-time (Supabase)', en: 'Real-time shared cloud database (Supabase)' },
      { id: 'Dilengkapi SOP operasional & perjanjian mitra', en: 'Backed by operational SOPs & partner agreements' },
    ],
    visuals: [
      {
        src: './assets/projects/konsultask-dashboard.png',
        caption: {
          id: 'Dashboard Statistik Founder KonsulTask menampilkan total order, pemasukan, tren bulanan, dan pembagian dana (data simulasi).',
          en: 'KonsulTask Founder Statistics Dashboard displaying order totals, revenue trends, and fund distribution (simulated data).',
        },
        badge: 'dummy-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Frontend ringan berbasis HTML/CSS/JavaScript modular (`app.js`, `db.js`, `config.js`) yang berkomunikasi langsung dengan Supabase (PostgreSQL + Authentication) sebagai basis data bersama lintas perangkat.',
        en: 'Lightweight modular web frontend (`app.js`, `db.js`, `config.js`) connected directly to Supabase (PostgreSQL + Auth) as a shared multi-device database.',
      },
      flow: [
        { label: 'Admin & Mitra', sublabel: 'Web Browser' },
        { label: 'KonsulTask Web App', sublabel: 'app.js · db.js · Auth' },
        { label: 'Supabase Cloud', sublabel: 'PostgreSQL & Auth' },
        { label: 'Transparansi Data', sublabel: 'Rekap Transaksi & Pendapatan' },
      ],
    },
    overview: {
      id: 'KonsulTask adalah inisiatif yang saya dirikan untuk mengelola layanan konsultasi secara profesional. Saya membangun KonsulTask Internal Dashboard v2 berbasis Supabase agar pencatatan proyek, rekap transaksi, dan transparansi bagi hasil tim/mitra tersentralisasi dalam satu dashboard.',
      en: 'KonsulTask is a consulting venture I founded to streamline technical and academic services. I built KonsulTask Internal Dashboard v2 on Supabase to centralize project tracking, transaction ledgers, and partner revenue transparency.',
    },
    problemStatement: {
      id: 'Pada fase awal operasional (v1), pencatatan transaksi lokal di satu perangkat menyulitkan kolaborasi tim dan transparansi status proyek antar-mitra secara real-time.',
      en: 'In early operations (v1), single-device local tracking hindered multi-person collaboration and real-time transaction transparency across partners.',
    },
    objectives: [
      { id: 'Memigrasikan pencatatan lokal menjadi shared database berbasis cloud (Supabase/PostgreSQL).', en: 'Migrate local records into a cloud-hosted shared database (Supabase/PostgreSQL).' },
      { id: 'Menyediakan autentikasi berbasis akun serta tampilan dashboard rekap transaksi yang bersih dan cepat.', en: 'Provide account-based authentication and a fast, transparent transaction dashboard.' },
      { id: 'Menyelaraskan sistem dengan pedoman operasional tim dan skema kerja sama mitra.', en: 'Align software workflows with formal team SOPs and partner agreements.' },
    ],
    responsibilities: [
      { id: 'Merancang model bisnis, pedoman operasional tim, dan perjanjian kerja sama mitra.', en: 'Defined business workflows, team operational guidelines, and partner agreements.' },
      { id: 'Merancang skema database Supabase dan membangun antarmuka dashboard v1 hingga v2.', en: 'Designed the Supabase database schema and built both v1 and v2 dashboard interfaces.' },
    ],
    keyFeatures: [
      { id: 'Autentikasi akun terhubung ke Supabase untuk akses internal tim.', en: 'Supabase-backed account authentication for internal team access.' },
      { id: 'Pencatatan dan rekap transaksi serta transparansi pendapatan dalam satu dashboard.', en: 'Unified transaction ledger and revenue transparency dashboard.' },
      { id: 'Pemisahan layer konfigurasi (`config.js`) dan akses data (`db.js`) agar mudah dipelihara.', en: 'Clean separation of configuration (`config.js`) and data access (`db.js`) layers.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjaga kecepatan akses dashboard tanpa overhead framework berat sekaligus aman secara autentikasi.',
          en: 'Keeping the internal dashboard ultra-fast without heavy build overhead while ensuring proper authentication.',
        },
        solution: {
          id: 'Menggunakan arsitektur JavaScript modular ringan yang langsung memanfaatkan Supabase Auth dan PostgreSQL.',
          en: 'Implemented a clean modular JavaScript architecture leveraging Supabase Auth and PostgreSQL directly.',
        },
      },
    ],
    businessImpact: [
      { id: 'Meningkatkan transparansi keuangan dan koordinasi tugas antar-mitra secara real-time.', en: 'Improved financial transparency and task visibility across team members in real time.' },
      { id: 'Membuktikan kemampuan product ownership dari ide bisnis hingga sistem operasional jadi.', en: 'Demonstrated full product ownership from operational SOPs to working cloud software.' },
    ],
    lessonsLearned: [
      { id: 'Membangun produk sendiri melatih kepekaan memilih teknologi paling efisien sesuai skala bisnis (*right-sizing architecture*).', en: 'Building your own venture sharpens judgment on right-sizing architecture to actual business needs.' },
    ],
  },

  // =========================================================================
  // D. FLUTTER MOBILE APPS (GALERIMA, SOLUSAM, MASKUY, MUJAER)
  // =========================================================================
  {
    slug: 'galerima-photobooth',
    name: 'Galerima Photobooth',
    shortTitle: {
      id: 'Galerima — Offline-First Android Photobooth (Flutter + Kotlin)',
      en: 'Galerima — Offline-First Android Photobooth (Flutter + Kotlin)',
    },
    tagline: {
      id: 'Aplikasi photobooth Android offline-first berbasis Flutter & Kotlin MethodChannel yang mengintegrasikan kamera Canon EOS 1100D (USB PTP), cetak Wi-Fi IPP Epson L8050, dan upload Google Drive.',
      en: 'Offline-first Android photobooth built with Flutter & Kotlin MethodChannel integrating Canon EOS 1100D (USB PTP), Epson L8050 Wi-Fi IPP printing, and Google Drive sync.',
    },
    group: 'mobile',
    groupLabel: { id: 'Mobile App (Flutter)', en: 'Mobile App (Flutter)' },
    period: '2026',
    role: { id: 'Mobile App Developer (Flutter & Android Native Bridge)', en: 'Mobile App Developer (Flutter & Android Native Bridge)' },
    clientOrOrg: 'GaleryMa (Commercial Photobooth)',
    techStack: ['Flutter', 'Dart', 'Kotlin MethodChannel', 'USB PTP (Canon)', 'Wi-Fi IPP (Epson)', 'Google Drive API', 'mDNS'],
    repoUrl: 'https://github.com/RifDmz/galerima-photobooth',
    apkDriveLabel: 'Galerima_Photobooth.apk',
    metrics: [
      { id: 'Integrasi hardware langsung: Canon EOS 1100D + Epson L8050', en: 'Direct hardware integration: Canon EOS 1100D + Epson L8050' },
      { id: 'Arsitektur offline-first pada tablet Android (Xiaomi Pad 6)', en: 'Offline-first Android tablet architecture (Xiaomi Pad 6)' },
    ],
    visuals: [
      {
        src: './assets/projects/galerima-template.png',
        caption: {
          id: 'Preview kalibrasi pemetaan 6 slot foto ke template cetak 1365×2048 px dengan overlay transparan.',
          en: 'Calibrated 6-slot photo composition preview mapped onto a 1365×2048 px transparent print overlay.',
        },
        badge: 'real-ss',
        aspect: 'photo',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi Flutter pada Xiaomi Pad 6 berkomunikasi dengan kamera Canon EOS 1100D via USB PTP melalui jembatan Kotlin `MethodChannel`, memproses komposisi 6 slot foto secara lokal (`final.jpg`), lalu mengirim ke printer Epson L8050 via IPP/Wi-Fi dan sinkronisasi opsional ke Google Drive.',
        en: 'Flutter app on Xiaomi Pad 6 controls a Canon EOS 1100D over USB PTP via a Kotlin `MethodChannel`, composes 6 photo slots locally (`final.jpg`), prints to an Epson L8050 over Wi-Fi IPP, and syncs copies via Google Drive HTTPS.',
      },
      flow: [
        { label: 'Canon EOS 1100D', sublabel: 'USB PTP' },
        { label: 'Kotlin MethodChannel', sublabel: 'CanonPtpCamera' },
        { label: 'Flutter Composer', sublabel: '6-Slot 1365×2048' },
        { label: 'Epson L8050 & Drive', sublabel: 'Wi-Fi IPP + HTTPS' },
      ],
    },
    overview: {
      id: 'Galerima Photobooth adalah aplikasi Android offline-first berbasis Flutter dan Kotlin native bridge yang dibangun untuk operasional booth foto komersial. Aplikasi mengendalikan pemotretan DSLR Canon EOS 1100D melalui kabel USB, menyusun hasil foto ke template 6 slot beresolusi tinggi, mencetak otomatis ke printer Epson L8050 melalui Wi-Fi IPP, dan mengunggah salinan digital ke Google Drive.',
      en: 'Galerima Photobooth is an offline-first Android application combining Flutter and a native Kotlin bridge for commercial photobooth operations—triggering a Canon EOS 1100D over USB PTP, composing high-res 6-slot print templates, printing via Wi-Fi IPP to an Epson L8050, and uploading softcopies to Google Drive.',
    },
    problemStatement: {
      id: 'Operasional photobooth di lokasi acara sering mengalami kendala koneksi internet tidak stabil serta ketergantungan pada laptop mahal dan perangkat lunak berlisensi berat.',
      en: 'Event photobooths often face unreliable venue internet and costly dependence on bulky laptops with expensive desktop software.',
    },
    objectives: [
      { id: 'Menggantikan setup laptop dengan tablet Android (Xiaomi Pad 6) yang ringkas dan 100% mampu beroperasi offline.', en: 'Replace laptop setups with a portable, 100% offline-capable Android tablet (Xiaomi Pad 6).' },
      { id: 'Menghubungkan DSLR Canon EOS 1100D via USB PTP dan printer Epson L8050 via Wi-Fi IPP langsung dari Flutter.', en: 'Connect Canon EOS 1100D (USB PTP) and Epson L8050 (Wi-Fi IPP) directly from Flutter.' },
      { id: 'Mengotomatiskan cropping, overlay template, cetak fisik, dan unggah Google Drive dalam satu alur cepat.', en: 'Automate center-crop composition, template overlay, physical printing, and Google Drive upload in one seamless flow.' },
    ],
    responsibilities: [
      { id: 'Merancang arsitektur alur Home → Capture → Preview → Process di Flutter beserta kalibrasi bounding-box 6 slot template.', en: 'Engineered the Flutter Home → Capture → Preview → Process pipeline and calibrated 6-slot template bounding boxes.' },
      { id: 'Membangun integrasi Kotlin `MethodChannel` (`CanonPtpCamera`) untuk kontrol kamera via USB PTP.', en: 'Implemented the native Kotlin `MethodChannel` (`CanonPtpCamera`) for USB PTP DSLR control.' },
      { id: 'Mengintegrasikan mDNS/IPP Wi-Fi printing ke Epson L8050 dan autentikasi Google Drive API.', en: 'Integrated mDNS/IPP Wi-Fi printing for Epson L8050 and Google Drive OAuth upload.' },
    ],
    keyFeatures: [
      { id: 'Kontrol shutter dan transfer foto langsung dari Canon EOS 1100D melalui USB PTP.', en: 'Direct DSLR shutter trigger and image transfer from Canon EOS 1100D via USB PTP.' },
      { id: 'Mesin komposisi otomatis 6 slot foto (`1365×2048`) dengan center-crop dan overlay template transparan.', en: 'Automated 6-slot image composer (`1365×2048`) with cover center-crop and transparent template overlay.' },
      { id: 'Pencetakan langsung ke Epson L8050 lewat jaringan Wi-Fi lokal (IPP/mDNS) tanpa internet.', en: 'Direct local Wi-Fi printing to Epson L8050 via IPP/mDNS with zero internet required.' },
      { id: 'Sinkronisasi salinan digital pelanggan ke Google Drive saat koneksi tersedia.', en: 'Optional customer softcopy upload to Google Drive when connectivity is available.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Flutter standar tidak memiliki plugin siap pakai yang stabil untuk protokol USB PTP DSLR Canon dan cetak IPP langsung.',
          en: 'Standard Flutter packages lack reliable out-of-the-box support for Canon USB PTP and direct IPP printing.',
        },
        solution: {
          id: 'Menulis native Kotlin bridge melalui `MethodChannel` untuk USB PTP serta memanfaatkan `multicast_dns` dan paket `image` Dart untuk pemrosesan grafis lokal berkecepatan tinggi.',
          en: 'Wrote a custom Kotlin `MethodChannel` bridge for USB PTP alongside `multicast_dns` and Dart `image` processing for fast on-device composition.',
        },
      },
    ],
    businessImpact: [
      { id: 'Menyederhanakan perangkat operasional photobooth menjadi setup tablet Android yang portabel dan tahan gangguan internet.', en: 'Streamlined photobooth hardware into a portable, internet-independent Android tablet rig.' },
      { id: 'Membuktikan kapabilitas integrasi mobile Flutter tingkat lanjut (native Kotlin + hardware I/O + printer lokal) yang sangat relevan untuk perangkat operasional gudang/kasir.', en: 'Demonstrated advanced Flutter engineering (native Kotlin + hardware I/O + local printing) directly transferable to warehouse/POS mobile apps.' },
    ],
    lessonsLearned: [
      { id: 'Aplikasi operasional lapangan wajib memprioritaskan arsitektur *offline-first* agar layanan tidak terhenti saat sinyal hilang.', en: 'Field-operation apps must prioritize offline-first architecture so business never halts when connectivity drops.' },
    ],
  },
  {
    slug: 'solusam',
    name: 'SOLUSAM',
    shortTitle: {
      id: 'SOLUSAM — Sistem Manajemen Sampah (CodeIgniter 4 + Flutter)',
      en: 'SOLUSAM — Waste Management Platform (CodeIgniter 4 + Flutter)',
    },
    tagline: {
      id: 'Platform manajemen transaksi & operasional pengelolaan sampah berbasis CodeIgniter 4/MySQL dengan aplikasi pendamping Flutter (Riverpod, GoRouter, Dio, QR Scanner).',
      en: 'Fullstack waste-management transaction & operations platform built with CodeIgniter 4/MySQL and a Flutter mobile companion (Riverpod, GoRouter, Dio, QR Scanner).',
    },
    group: 'mobile',
    groupLabel: { id: 'Fullstack Web + Flutter', en: 'Fullstack Web + Flutter' },
    period: '2025 – 2026',
    role: { id: 'Fullstack & Mobile App Developer', en: 'Fullstack & Mobile App Developer' },
    clientOrOrg: 'SOLUSAM (Kolaborasi Proyek)',
    techStack: ['Flutter', 'Riverpod', 'GoRouter', 'Dio', 'Mobile Scanner', 'CodeIgniter 4', 'MySQL'],
    repoUrl: 'https://github.com/RifDmz/flutter-solusam',
    apkDriveLabel: 'Flutter_SOLUSAM.apk',
    metrics: [
      { id: 'Arsitektur feature-first Flutter + 8 modul inti', en: 'Feature-first Flutter architecture + 8 core modules' },
      { id: 'Backend REST API CodeIgniter 4 + Web Admin', en: 'CodeIgniter 4 REST API & Web Admin dashboard' },
    ],
    visuals: [
      {
        src: './assets/projects/solusam-dashboard.jpg',
        caption: {
          id: 'Dashboard web SOLUSAM menampilkan ringkasan transaksi, total berat sampah, uang masuk/keluar, dan transaksi terbaru (data uji).',
          en: 'SOLUSAM web dashboard summarizing transaction totals, weight metrics, cashflow, and recent entries (test data).',
        },
        badge: 'real-ss',
        aspect: 'desktop',
      },
      {
        src: './assets/projects/solusam-data.jpg',
        caption: {
          id: 'Modul master Data Sampah dengan harga beli, harga jual, satuan, dan kalkulasi margin otomatis.',
          en: 'Master item catalog featuring purchase price, selling price, unit of measure, and automatic margin calculation.',
        },
        badge: 'real-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi mobile Flutter berstruktur *feature-first* (`auth`, `dashboard`, `klien`, `transaksi`, `pembayaran`, `sampah`, `laporan`) menggunakan Riverpod & Dio untuk mengonsumsi REST API dari backend CodeIgniter 4 + MySQL.',
        en: 'Feature-first Flutter app (`auth`, `dashboard`, `klien`, `transaksi`, `pembayaran`, `sampah`, `laporan`) using Riverpod & Dio to consume REST APIs from a CodeIgniter 4 + MySQL backend.',
      },
      flow: [
        { label: 'Flutter Mobile', sublabel: 'Riverpod · GoRouter · QR' },
        { label: 'Dio HTTP Client', sublabel: 'Secure Token Storage' },
        { label: 'CodeIgniter 4 API', sublabel: 'Auth · Transaksi · Laporan' },
        { label: 'MySQL Database', sublabel: 'Klien · Harga · Margin' },
      ],
    },
    overview: {
      id: 'SOLUSAM (Solusi Sampah) adalah sistem manajemen operasional dan transaksi pengelolaan sampah yang terdiri atas web dashboard & REST API berbasis CodeIgniter 4 serta aplikasi mobile pendamping berbasis Flutter dengan state management Riverpod, navigasi GoRouter, dan pemindai kode (`mobile_scanner`).',
      en: 'SOLUSAM is an operational waste-management and transaction platform combining a CodeIgniter 4 web admin/API backend with a Flutter mobile companion engineered with Riverpod state management, GoRouter navigation, and QR/barcode scanning.',
    },
    problemStatement: {
      id: 'Pencatatan pembelian, penjualan, harga beli/jual per kategori, data klien, dan metode pembayaran secara manual membuat perhitungan margin dan laporan keuangan harian lambat serta rawan selisih.',
      en: 'Manual tracking of purchases, sales, buy/sell pricing, client accounts, and payment methods made margin calculation and daily financial reporting slow and error-prone.',
    },
    objectives: [
      { id: 'Membangun sistem pencatatan transaksi beli/jual, master item/harga/margin, klien, dan pembayaran secara terpusat.', en: 'Centralize buy/sell transactions, master item pricing/margins, client records, and payment tracking.' },
      { id: 'Menyediakan aplikasi mobile Flutter modular agar petugas lapangan dapat memantau dashboard dan mencatat transaksi langsung dari perangkat mobile.', en: 'Deliver a modular Flutter mobile app enabling field operators to monitor dashboards and log transactions on the go.' },
    ],
    responsibilities: [
      { id: 'Mengembangkan aplikasi mobile Flutter (`flutter_solusam`) menggunakan arsitektur feature-first dengan Riverpod, Freezed, GoRouter, Dio, dan Flutter Secure Storage.', en: 'Developed the Flutter mobile app (`flutter_solusam`) using feature-first architecture with Riverpod, Freezed, GoRouter, Dio, and Secure Storage.' },
      { id: 'Berkolaborasi pada integrasi endpoint backend CodeIgniter 4 (`SOLUSAM`) dan pengujian alur transaksi serta pelaporan.', en: 'Collaborated on CodeIgniter 4 backend API integration (`SOLUSAM`) and end-to-end transaction/report testing.' },
    ],
    keyFeatures: [
      { id: '8 modul terintegrasi di Flutter: Auth, Dashboard, Klien, Sampah (Master Item), Transaksi, Pembayaran, Metode Pembayaran, dan Laporan.', en: '8 integrated Flutter modules: Auth, Dashboard, Clients, Master Items, Transactions, Payments, Payment Methods, and Reports.' },
      { id: 'Kalkulasi otomatis harga beli, harga jual, dan margin per satuan barang.', en: 'Automated buy price, sell price, and margin calculation per unit.' },
      { id: 'Penyimpanan token aman (`flutter_secure_storage`) dan integrasi pemindai QR/barcode (`mobile_scanner`).', en: 'Secure token persistence (`flutter_secure_storage`) and QR/barcode scanner (`mobile_scanner`).' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjaga konsistensi state dan kode tetap skalabel ketika jumlah modul transaksi mobile bertambah.',
          en: 'Keeping mobile state consistent and scalable as transaction modules expanded.',
        },
        solution: {
          id: 'Menerapkan struktur folder *feature-first* bersama `flutter_riverpod`, `freezed`, dan interceptor `dio` terpusat untuk manajemen token dan error API.',
          en: 'Adopted feature-first modularization with `flutter_riverpod`, `freezed`, and centralized `dio` interceptors for auth tokens and error handling.',
        },
      },
    ],
    businessImpact: [
      { id: 'Pola arsitektur transaksi, master harga/margin, klien, dan aplikasi mobile lapangan ini memiliki kesamaan struktural langsung dengan kebutuhan operasional distributor/toko bahan bangunan.', en: 'Its transaction, pricing/margin, client, and field-mobile architecture maps directly onto building-material distributor operations.' },
    ],
    lessonsLearned: [
      { id: 'Investasi pada arsitektur *feature-first* dan *typed models* (`freezed`/`json_serializable`) sejak awal membuat penambahan fitur baru jauh lebih cepat dan minim bug.', en: 'Investing early in feature-first structure and typed models (`freezed`) accelerates feature velocity and minimizes runtime bugs.' },
    ],
  },
  {
    slug: 'maskuy',
    name: 'MASKUY',
    shortTitle: {
      id: 'MASKUY — Taman Mas Kemambang Ticketing & Information System',
      en: 'MASKUY — Taman Mas Kemambang Ticketing & Information System',
    },
    tagline: {
      id: 'Sistem informasi wisata & pemesanan tiket Taman Mas Kemambang (Web & Mobile Flutter) lengkap dengan manajemen proyek dan dokumentasi rekayasa SKPL/DPPL/DUPL.',
      en: 'Taman Mas Kemambang tourism information & ticket-booking system (Web & Flutter Mobile) with end-to-end project management and SKPL/DPPL/DUPL engineering docs.',
    },
    group: 'mobile',
    groupLabel: { id: 'Project Management + Mobile', en: 'Project Management + Mobile' },
    period: 'Sep 2024 – Apr 2025',
    role: { id: 'Project Manager & Mobile Developer (Flutter)', en: 'Project Manager & Mobile Developer (Flutter)' },
    clientOrOrg: 'Taman Mas Kemambang (Proyek Akademik Terapan)',
    techStack: ['Flutter', 'Dart', 'Project Management', 'SKPL / DPPL / DUPL', 'ERD & DFD', 'UI/UX'],
    repoUrl: 'https://github.com/RifDmz/maskuy-mobile',
    apkDriveLabel: 'MASKUY_Mobile.apk',
    metrics: [
      { id: 'Dokumentasi rekayasa lengkap: SKPL, DPPL, DUPL, User Manual', en: 'Complete engineering docs: SRS, Design, Test & User Manual' },
      { id: 'Pengujian kepuasan pengguna berbasis Skala Likert', en: 'Validated via Likert-scale user evaluation' },
    ],
    visuals: [
      {
        src: './assets/projects/maskuy-mobile.png',
        caption: {
          id: 'Tampilan aplikasi Flutter MASKUY yang dijalankan langsung dari source code lokal pada viewport mobile.',
          en: 'MASKUY Flutter mobile app built and captured directly from local source code on a mobile viewport.',
        },
        badge: 'real-ss',
        aspect: 'mobile',
      },
    ],
    architecture: {
      summary: {
        id: 'Dirancang dengan pendekatan rekayasa perangkat lunak terstruktur mulai dari DFD Level 0–2, ERD & Normalisasi, hingga implementasi antarmuka pemesanan tiket dan informasi destinasi pada Flutter & Web.',
        en: 'Engineered through formal software documentation—DFD Levels 0–2, normalized ERD—into a tourism information and ticket-booking interface across Web and Flutter.',
      },
      flow: [
        { label: 'Pengunjung', sublabel: 'Web / Flutter App' },
        { label: 'Katalog Wisata', sublabel: 'Info Wahana & Tarif' },
        { label: 'Modul Pemesanan', sublabel: 'Order & Validasi Tiket' },
        { label: 'Operator Wisata', sublabel: 'Rekap Kunjungan' },
      ],
    },
    overview: {
      id: 'MASKUY adalah sistem informasi dan pemesanan tiket untuk objek wisata Taman Mas Kemambang. Saya memimpin tim sebagai Project Manager dari tahap analisis kebutuhan hingga pengiriman sistem, serta turut mengembangkan versi aplikasi mobile Flutter-nya.',
      en: 'MASKUY is a tourism information and ticket-booking system for Taman Mas Kemambang. I led the team as Project Manager from requirement scoping to delivery while also building the Flutter mobile application.',
    },
    problemStatement: {
      id: 'Informasi wahana, jadwal operasional, dan pemesanan tiket wisata yang belum terdigitalisasi menyebabkan antrean loket pada hari ramai dan keterbatasan akses informasi bagi pengunjung luar daerah.',
      en: 'Lack of centralized digital tourism info and ticket ordering caused ticket-booth queues during peak days and limited visibility for out-of-town visitors.',
    },
    objectives: [
      { id: 'Menyediakan pusat informasi wahana, fasilitas, dan tarif Taman Mas Kemambang secara daring.', en: 'Provide an accessible online hub for attractions, facilities, and ticket pricing.' },
      { id: 'Mempermudah alur pemesanan tiket dan koordinasi pengerjaan tim lintas peran dengan jadwal terukur.', en: 'Streamline ticket ordering and manage cross-functional team delivery against clear milestones.' },
    ],
    responsibilities: [
      { id: 'Memimpin analisis kebutuhan, pemecahan tugas (*task breakdown*), penentuan prioritas fitur, dan penanganan *change request*.', en: 'Led requirement analysis, task breakdown, feature prioritization, and change-request management.' },
      { id: 'Mengawal penyusunan dokumen rekayasa formal (SKPL, DPPL, DUPL, ERD, DFD, User Manual) dan evaluasi Skala Likert.', en: 'Directed formal engineering documentation (SRS, Design, Testing, ERD, DFD, User Manual) and Likert-scale user testing.' },
      { id: 'Mengembangkan antarmuka mobile Flutter untuk informasi destinasi dan pemesanan.', en: 'Built the Flutter mobile app interface for destination discovery and booking.' },
    ],
    keyFeatures: [
      { id: 'Informasi lengkap destinasi, fasilitas, galeri, dan panduan kunjungan Taman Mas Kemambang.', en: 'Comprehensive destination guide covering attractions, facilities, and visitor info.' },
      { id: 'Alur pemesanan tiket wisata yang ringkas dan ramah pengguna.', en: 'Streamlined, user-friendly tourism ticket booking flow.' },
      { id: 'Dokumentasi teknis & panduan pengguna lengkap untuk keberlanjutan operasional.', en: 'Complete engineering specs and user manual supporting operational handover.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjaga keselarasan antara dokumen spesifikasi, desain UI, dan implementasi kode di tengah perubahan kebutuhan.',
          en: 'Keeping specifications, UI designs, and code implementation aligned amid evolving requests.',
        },
        solution: {
          id: 'Menerapkan pembagian kepemilikan tugas yang jelas, review progres berkala, dan dokumentasi perubahan terstruktur.',
          en: 'Enforced clear task ownership, milestone reviews, and structured change tracking.' },
      },
    ],
    businessImpact: [
      { id: 'Menghasilkan prototipe sistem informasi dan pemesanan tiket lengkap dengan blueprint rekayasa siap lanjut ke produksi.', en: 'Delivered a functional ticketing & info prototype backed by production-ready engineering blueprints.' },
    ],
    lessonsLearned: [
      { id: 'Dokumentasi kebutuhan yang matang di awal (SKPL/ERD) menghemat banyak waktu revisi pada tahap implementasi.', en: 'Thorough upfront requirements and ERD modeling prevent costly mid-development rework.' },
    ],
  },
  {
    slug: 'monitoring-mujaer',
    name: 'Monitoring Mujaer',
    shortTitle: {
      id: 'Monitoring Mujaer Mobile — IoT Aquaculture App (Flutter + Firebase)',
      en: 'Monitoring Mujaer Mobile — IoT Aquaculture App (Flutter + Firebase)',
    },
    tagline: {
      id: 'Aplikasi mobile Flutter untuk pemantauan kualitas air kolam budidaya ikan mujaer secara real-time dengan Firebase Realtime Database, riwayat pengukuran, dan notifikasi.',
      en: 'Flutter mobile app for real-time tilapia pond water-quality monitoring backed by Firebase Realtime Database, historical logs, and threshold alerts.',
    },
    group: 'mobile',
    groupLabel: { id: 'Mobile App (Flutter)', en: 'Mobile App (Flutter)' },
    period: '2026',
    role: { id: 'Mobile App Developer (Vendor / Freelance)', en: 'Mobile App Developer (Vendor / Freelance)' },
    clientOrOrg: 'Proyek Klien / Vendor IoT',
    techStack: ['Flutter', 'Dart', 'Firebase Realtime DB', 'Local Notifications', 'IoT Telemetry'],
    repoUrl: 'https://github.com/RifDmz/monitoring-mujaer-mobile',
    apkDriveLabel: 'Monitoring_Mujaer_Mobile.apk',
    metrics: [
      { id: 'Streaming telemetry sensor real-time ke Flutter', en: 'Real-time IoT sensor streaming to Flutter' },
      { id: 'Riwayat pengukuran & layanan notifikasi kondisi air', en: 'Historical logging & water-condition alert service' },
    ],
    visuals: [
      {
        src: './assets/projects/mujaer-dashboard.png',
        caption: {
          id: 'Pratinjau antarmuka mobile Monitoring Mujaer (simulasi data sensor pH, suhu, TDS & riwayat). APK lengkap tersedia di Google Drive.',
          en: 'Monitoring Mujaer mobile UI preview (simulated pH, temperature, TDS & history). Full APK available on Google Drive.',
        },
        badge: 'mockup',
        aspect: 'mobile',
      },
    ],
    architecture: {
      summary: {
        id: 'Sensor kolam mengirim pembacaan ke Firebase Realtime Database yang disinkronkan secara langsung oleh `FirebaseService` di Flutter, dilengkapi `NotificationService` dan halaman riwayat (`HistoryPage`).',
        en: 'Pond sensors stream readings to Firebase Realtime Database consumed live by Flutter’s `FirebaseService`, paired with `NotificationService` alerts and `HistoryPage` logs.',
      },
      flow: [
        { label: 'Node Sensor Kolam', sublabel: 'pH · Suhu · Kekeruhan/TDS' },
        { label: 'Firebase RTDB', sublabel: 'Cloud Sync' },
        { label: 'Flutter App', sublabel: 'Home · History · Alerts' },
        { label: 'Pembudidaya', sublabel: 'Tindakan Cepat' },
      ],
    },
    overview: {
      id: 'Monitoring Mujaer Mobile adalah aplikasi Flutter yang dikembangkan sebagai vendor independen untuk membantu pembudidaya memantau parameter kualitas air kolam ikan mujaer secara real-time, melihat riwayat tren, dan menerima peringatan ketika parameter keluar batas aman.',
      en: 'Monitoring Mujaer Mobile is a Flutter application delivered as an independent vendor to help fish farmers track tilapia pond water parameters in real time, review measurement history, and receive threshold alerts.',
    },
    problemStatement: {
      id: 'Perubahan kualitas air kolam budidaya yang terlambat terdeteksi dapat menurunkan kesehatan ikan dan menyebabkan kerugian panen.',
      en: 'Unnoticed shifts in pond water quality can stress fish stock and lead to costly harvest losses.',
    },
    objectives: [
      { id: 'Menampilkan pembacaan sensor kolam secara real-time di perangkat Android pembudidaya.', en: 'Stream live pond sensor metrics directly to farmers’ Android devices.' },
      { id: 'Menyediakan halaman riwayat pengukuran serta sistem notifikasi dini.', en: 'Provide structured measurement history and early-warning notifications.' },
    ],
    responsibilities: [
      { id: 'Merancang struktur aplikasi Flutter (`models`, `pages`, `services`) dan mengintegrasikan Firebase Realtime Database.', en: 'Structured the Flutter app (`models`, `pages`, `services`) and integrated Firebase Realtime Database.' },
      { id: 'Mengimplementasikan halaman beranda pemantauan, halaman riwayat, dan layanan notifikasi.', en: 'Built the live monitoring dashboard, history view, and notification service.' },
    ],
    keyFeatures: [
      { id: 'Pemantauan parameter kualitas air secara real-time dari Firebase.', en: 'Real-time water parameter monitoring streamed from Firebase.' },
      { id: 'Halaman riwayat pengukuran terstruktur untuk evaluasi berkala.', en: 'Structured measurement history log for periodic review.' },
      { id: 'Layanan notifikasi otomatis saat kondisi air melewati ambang batas.', en: 'Automated alert notifications when water metrics cross safe thresholds.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjaga parsing model data sensor tetap aman ketika nilai dari Firebase kosong atau berubah format.',
          en: 'Preventing crashes when incoming Firebase telemetry payloads contain null or malformed values.',
        },
        solution: {
          id: 'Menerapkan defensive parsing pada model `WaterData` dengan nilai default yang aman dan indikator status koneksi.',
          en: 'Implemented defensive parsing in the `WaterData` model with safe fallbacks and clear connection indicators.',
        },
      },
    ],
    businessImpact: [
      { id: 'Memungkinkan pemantauan kolam jarak jauh dari ponsel tanpa pengecekan manual berulang.', en: 'Enabled remote pond monitoring from smartphones without repeated manual checks.' },
    ],
    lessonsLearned: [
      { id: 'Pemisahan layer `services` (`firebase_service`, `notification_service`) memudahkan pengujian dan pemeliharaan aplikasi Flutter IoT.', en: 'Isolating Firebase and notification logic inside dedicated service layers simplifies IoT Flutter maintenance.' },
    ],
  },

  // =========================================================================
  // E. IOT & COMMUNITY IMPACT (WATRIC & SMART EGG INCUBATOR)
  // =========================================================================
  {
    slug: 'watric',
    name: 'WATRIC',
    shortTitle: {
      id: 'WATRIC — IoT Water Feasibility Monitoring System',
      en: 'WATRIC — IoT Water Feasibility Monitoring System',
    },
    tagline: {
      id: 'Sistem pemantauan kelayakan air berbasis ESP32, Flutter, dan Firebase (sensor pH, suhu, TDS) dengan klasifikasi decision-tree; dipimpin sebagai Project Manager tim 5 orang dan dipublikasikan Informatika Telkom University.',
      en: 'ESP32, Flutter & Firebase water-feasibility monitoring system (pH, temperature, TDS sensors) with decision-tree classification; led 5-person team as PM and featured by Telkom University Informatics.',
    },
    group: 'iot',
    groupLabel: { id: 'IoT + Mobile + PM', en: 'IoT + Mobile + PM' },
    period: '2025 – Jan 2026',
    role: { id: 'Project Manager & IoT / Mobile Developer', en: 'Project Manager & IoT / Mobile Developer' },
    clientOrOrg: 'PDAM Pemalang & Telkom University Purwokerto',
    techStack: ['ESP32', 'Flutter', 'Firebase RTDB', 'Sensor pH / Suhu / TDS', 'Decision-Tree Rules', 'C++ / Arduino'],
    repoUrl: 'https://github.com/RifDmz/watric-iot-firmware',
    metrics: [
      { id: 'Dipimpin sebagai Project Manager dalam tim 5 orang', en: 'Led 5-person engineering team as Project Manager' },
      { id: 'Dipublikasikan oleh Informatika Telkom University (Jan 2026)', en: 'Featured by Telkom University Informatics (Jan 2026)' },
    ],
    visuals: [
      {
        src: './assets/projects/watric-hardware.jpg',
        caption: {
          id: 'Foto perangkat keras asli WATRIC: modul ESP32, sensor pH (BNC), dan TDS Meter v1.0 dalam boks pelindung tahan air.',
          en: 'Actual WATRIC hardware enclosure containing ESP32, BNC pH sensor module, and TDS Meter v1.0.',
        },
        badge: 'hardware',
        aspect: 'photo',
      },
      {
        src: './assets/projects/watric-poster.png',
        caption: {
          id: 'Poster tim pengembang proyek WATRIC (Telkom University Purwokerto).',
          en: 'WATRIC engineering team showcase poster (Telkom University Purwokerto).',
        },
        badge: 'hardware',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Node ESP32 membaca sensor pH, suhu, dan TDS secara kontinu, mengirim data ke Firebase Realtime Database, lalu mesin aturan *decision-tree* (pH 6,5–8,5; suhu 25–30°C; TDS < 500 ppm) mengklasifikasikan kelayakan air ke aplikasi Flutter beserta riwayat dan laporan.',
        en: 'An ESP32 node continuously samples pH, temperature, and TDS sensors, pushes telemetry to Firebase Realtime Database, and applies a decision-tree classifier (pH 6.5–8.5, 25–30°C, TDS < 500 ppm) surfaced in Flutter with history and reports.',
      },
      flow: [
        { label: 'ESP32 + Sensor', sublabel: 'pH · Suhu · TDS' },
        { label: 'Firebase RTDB', sublabel: 'Real-Time Stream' },
        { label: 'Decision-Tree Engine', sublabel: 'Layak / Tidak Layak' },
        { label: 'Flutter App & Web', sublabel: 'Riwayat & Laporan' },
      ],
    },
    overview: {
      id: 'WATRIC adalah sistem pemantauan kelayakan air berbasis IoT yang dibangun bersama tim beranggotakan 5 orang—berawal dari kebutuhan pemantauan saat magang di PDAM Pemalang hingga dikembangkan penuh menjadi sistem terintegrasi ESP32, Firebase, dan aplikasi mobile Flutter. Proyek ini dipublikasikan oleh Program Studi Informatika Telkom University pada Januari 2026.',
      en: 'WATRIC is an IoT water-feasibility monitoring system built with a 5-person team—originating during my internship at PDAM Pemalang and expanded into a full ESP32, Firebase, and Flutter platform featured by Telkom University Informatics in January 2026.',
    },
    problemStatement: {
      id: 'Pengujian kualitas air secara manual hanya memberikan angka mentah sesaat sehingga operator maupun masyarakat sulit memantau tren kualitas air secara berkelanjutan dan mengetahui status kelayakannya dengan cepat.',
      en: 'Manual spot-checks only provide raw, intermittent numbers, making continuous quality tracking and instant safe/unsafe decisions difficult for operators and end users.',
    },
    objectives: [
      { id: 'Membangun perangkat IoT ESP32 yang andal untuk membaca pH, suhu, dan TDS secara real-time.', en: 'Build a reliable ESP32 IoT node measuring pH, temperature, and TDS continuously.' },
      { id: 'Menerapkan klasifikasi kelayakan air berbasis *decision-tree* agar pengguna langsung mendapat status Layak / Tidak Layak.', en: 'Apply decision-tree rules so users immediately see actionable Safe / Unsafe results instead of raw numbers.' },
      { id: 'Menyediakan riwayat pengukuran dan ekspor laporan berbasis tanggal pada aplikasi Flutter & dashboard web.', en: 'Provide measurement history and date-range report exports across Flutter and web dashboards.' },
    ],
    responsibilities: [
      { id: 'Bertindak sebagai Project Manager tim 5 orang: perencanaan ruang lingkup, pembagian kerja hardware/software, manajemen risiko, dan pengiriman akhir.', en: 'Served as Project Manager for a 5-person team covering scope planning, hardware/software tasking, risk management, and final delivery.' },
      { id: 'Merancang integrasi sensor ESP32 ke Firebase, aturan ambang batas kelayakan, kalibrasi perangkat, serta pengembangan antarmuka pemantauan.', en: 'Engineered ESP32-to-Firebase telemetry, feasibility threshold rules, hardware calibration, and monitoring interfaces.' },
    ],
    keyFeatures: [
      { id: 'Pemantauan real-time tiga parameter utama: pH (6,5–8,5), suhu (25–30°C), dan TDS (< 500 ppm).', en: 'Real-time monitoring of three key metrics: pH (6.5–8.5), temperature (25–30°C), and TDS (< 500 ppm).' },
      { id: 'Klasifikasi otomatis kelayakan air berbasis aturan *decision-tree*.', en: 'Automated water feasibility classification powered by decision-tree logic.' },
      { id: 'Riwayat pengukuran tersimpan di Firebase dan fitur pelaporan berbasis rentang tanggal.', en: 'Cloud-stored measurement history and date-filtered reporting.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Drift pembacaan sensor pH & TDS di lapangan serta stabilitas transmisi data saat sinyal Wi-Fi fluktuatif.',
          en: 'Field calibration drift on pH/TDS probes and telemetry dropouts under unstable Wi-Fi.',
        },
        solution: {
          id: 'Melakukan kalibrasi berkala menggunakan larutan standar, merakit enclosure pelindung rapi, serta menambahkan penanganan reconnect otomatis pada firmware ESP32.',
          en: 'Performed standard-buffer sensor calibration, housed electronics in a sealed enclosure, and added auto-reconnect logic in ESP32 firmware.',
        },
      },
    ],
    businessImpact: [
      { id: 'Dipublikasikan secara resmi oleh Informatika Telkom University (Januari 2026) sebagai inovasi IoT terapan.', en: 'Officially featured by Telkom University Informatics (January 2026) as an applied IoT innovation.' },
      { id: 'Membuktikan kemampuan memimpin tim lintas disiplin (hardware, cloud, mobile) hingga selesai tepat waktu.', en: 'Proved cross-disciplinary leadership across hardware, cloud, and mobile delivery.' },
    ],
    lessonsLearned: [
      { id: 'Menyajikan keputusan yang mudah dipahami (*Layak / Tidak Layak*) jauh lebih bernilai bagi pengguna dibandingkan hanya menampilkan angka mentah.', en: 'Surfacing clear, actionable decisions (Safe / Unsafe) delivers far greater user value than raw telemetry alone.' },
    ],
  },
  {
    slug: 'smart-egg-incubator',
    name: 'Smart Egg Incubator',
    shortTitle: {
      id: 'Smart Egg Incubator — IoT Pemberdayaan Ekonomi Desa Muntang',
      en: 'Smart Egg Incubator — IoT Women’s Empowerment (Desa Muntang)',
    },
    tagline: {
      id: 'Penetas telur cerdas berbasis IoT untuk pemberdayaan ekonomi perempuan di Desa Muntang; meningkatkan pemahaman peserta dari 46% ke 91% (kepuasan 3,69/4,00) dan terbit di jurnal ber-DOI.',
      en: 'IoT smart egg incubator for women’s economic empowerment in Desa Muntang; raised participant comprehension from 46% to 91% (3.69/4.00 satisfaction) and published with DOI.',
    },
    group: 'iot',
    groupLabel: { id: 'IoT & Publikasi Ilmiah', en: 'IoT & Publication' },
    period: 'Nov 2025 – 2026',
    role: { id: 'Anggota Tim Pengembang IoT & Pelatihan Lapangan', en: 'IoT Developer & Field Training Team Member' },
    clientOrOrg: 'Program Pengabdian Masyarakat — Desa Muntang, Purbalingga',
    techStack: ['ESP32 / IoT', 'Sensor Suhu & Kelembapan', 'Kontrol Otomatis', 'Pelatihan Lapangan', 'Publikasi Ilmiah'],
    liveUrl: 'https://doi.org/10.59025/a95a4s30',
    metrics: [
      { id: 'Pemahaman peserta meningkat: 46% → 91%', en: 'Participant comprehension rose: 46% → 91%' },
      { id: 'Skor kepuasan peserta: 3,69 / 4,00', en: 'Participant satisfaction: 3.69 / 4.00' },
      { id: 'Publikasi Jurnal · DOI: 10.59025/a95a4s30', en: 'Journal Publication · DOI: 10.59025/a95a4s30' },
    ],
    visuals: [
      {
        caption: {
          id: 'Ringkasan arsitektur kontrol suhu/kelembapan otomatis & dampak terukur program Desa Muntang (DOI 10.59025/a95a4s30).',
          en: 'Automated temperature/humidity control architecture & measured community impact in Desa Muntang (DOI 10.59025/a95a4s30).',
        },
        badge: 'mockup',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Sensor suhu dan kelembapan di dalam ruang penetas mengirim pembacaan ke mikrokontroler untuk mengendalikan pemanas dan sirkulasi secara otomatis, disertai pemantauan status bagi pengelola.',
        en: 'Incubator chamber temperature and humidity sensors feed a microcontroller that regulates heating and airflow automatically while reporting live status to operators.',
      },
      flow: [
        { label: 'Sensor Suhu & RH', sublabel: 'Ruang Inkubator' },
        { label: 'Kontroler IoT', sublabel: 'Regulasi Otomatis' },
        { label: 'Aktuator Pemanas', sublabel: 'Stabilitas Suhu Tetap' },
        { label: 'Monitoring & Mitra', sublabel: 'Kelompok Perempuan Desa' },
      ],
    },
    overview: {
      id: 'Program pengabdian masyarakat di Desa Muntang, Purbalingga yang menghadirkan alat penetas telur cerdas berbasis IoT guna mendukung kemandirian ekonomi kelompok perempuan. Selain membangun dan menerapkan perangkat, tim menyelenggarakan pelatihan langsung dan mendokumentasikan hasil evaluasi dalam publikasi ilmiah di Jurnal Masyarakat Madani Indonesia (Vol. 5, No. 1, 2026).',
      en: 'Community empowerment initiative in Desa Muntang, Purbalingga deploying an IoT smart egg incubator to support local women’s economic independence. Beyond building and deploying the device, our team led hands-on training and published measured outcomes in Jurnal Masyarakat Madani Indonesia (Vol. 5, No. 1, 2026).',
    },
    problemStatement: {
      id: 'Metode penetasan konvensional membutuhkan pemantauan suhu manual terus-menerus dan rentan gagal tetas akibat fluktuasi suhu lingkungan.',
      en: 'Conventional hatching relies on constant manual temperature checks and suffers lower hatch rates due to ambient temperature fluctuations.',
    },
    objectives: [
      { id: 'Menyediakan mesin penetas telur berbasis IoT dengan kendali suhu dan kelembapan yang stabil.', en: 'Provide an IoT egg incubator maintaining stable temperature and humidity automatically.' },
      { id: 'Melatih kelompok perempuan Desa Muntang agar mampu mengoperasikan dan merawat perangkat secara mandiri.', en: 'Train Desa Muntang women’s groups to operate and maintain the system independently.' },
    ],
    responsibilities: [
      { id: 'Berpartisipasi dalam perancangan, perakitan, pengujian perangkat penetas telur berbasis IoT, serta pelaksanaan pelatihan lapangan.', en: 'Contributed to IoT incubator design, assembly, testing, and on-site community training.' },
      { id: 'Turut menyusun laporan hasil dan artikel publikasi ilmiah bersama tim peneliti.', en: 'Co-authored outcome evaluation and the published scientific journal article.' },
    ],
    keyFeatures: [
      { id: 'Pemantauan dan kendali otomatis suhu serta kelembapan ruang inkubator.', en: 'Automated temperature and humidity monitoring and regulation.' },
      { id: 'Antarmuka operasional sederhana yang dirancang mudah dipahami oleh pengguna non-teknis.', en: 'Simple operational workflow designed for non-technical community operators.' },
      { id: 'Evaluasi dampak kuantitatif (pre-test/post-test dan survei kepuasan).', en: 'Quantified impact evaluation via pre/post comprehension tests and satisfaction surveys.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menjembatani pemahaman teknologi IoT bagi peserta pelatihan yang sebagian besar belum terbiasa dengan perangkat digital.',
          en: 'Bridging IoT concepts for community participants with limited prior digital-device familiarity.',
        },
        solution: {
          id: 'Menyusun modul demonstrasi praktik langsung bertahap sehingga pemahaman peserta meningkat signifikan dari 46% menjadi 91%.',
          en: 'Delivered step-by-step hands-on demonstrations, lifting comprehension from 46% to 91%.' },
      },
    ],
    businessImpact: [
      { id: 'Pemahaman peserta meningkat dari 46% menjadi 91% dengan tingkat kepuasan 3,69/4,00.', en: 'Comprehension rose from 46% to 91% with a 3.69/4.00 satisfaction rating.' },
      { id: 'Terpublikasi secara resmi di Jurnal Masyarakat Madani Indonesia (DOI: 10.59025/a95a4s30).', en: 'Published in Jurnal Masyarakat Madani Indonesia (DOI: 10.59025/a95a4s30).' },
    ],
    lessonsLearned: [
      { id: 'Keberhasilan teknologi tidak hanya ditentukan oleh kecanggihan sistem, tetapi oleh seberapa mudah pengguna akhir mengadopsinya.', en: 'Technology succeeds not by complexity, but by how effortlessly end users can adopt and trust it.' },
    ],
  },

  // =========================================================================
  // F. VENDOR / FREELANCE CLIENT BUILDS (PIXORA, RADIT, HIDROPONIK, LANSIA)
  // =========================================================================
  {
    slug: 'pixora',
    name: 'Pixora Studio',
    shortTitle: {
      id: 'Pixora Studio — Platform Booking & Invoice (Web PHP + Flutter)',
      en: 'Pixora Studio — Studio Booking & Invoice Platform (PHP Web + Flutter)',
    },
    tagline: {
      id: 'Sistem pemesanan layanan kreatif & manajemen pesanan lintas platform: Web PHP Native/MySQL + aplikasi mobile Flutter dengan invoice otomatis.',
      en: 'Cross-platform creative studio booking & order-management suite combining Native PHP/MySQL Web and a Flutter mobile app with automated invoicing.',
    },
    group: 'product-vendor',
    groupLabel: { id: 'Vendor / Fullstack + Mobile', en: 'Vendor / Fullstack + Mobile' },
    period: '2026',
    role: { id: 'Fullstack & Mobile Developer (Vendor)', en: 'Fullstack & Mobile Developer (Vendor)' },
    clientOrOrg: 'Proyek Klien / Vendor',
    techStack: ['PHP Native', 'MySQL', 'Flutter', 'REST API', 'HTML / CSS / JS'],
    repoUrl: 'https://github.com/RifDmz/pixora-fullstack',
    apkDriveLabel: 'Pixora_Mobile_Release.apk',
    metrics: [
      { id: 'Sinkronisasi Web + Mobile API dalam 1 database MySQL', en: 'Web + Mobile API sharing 1 MySQL database' },
      { id: 'Alur lengkap: Katalog → Booking → Checkout → Invoice', en: 'Complete flow: Catalog → Booking → Checkout → Invoice' },
    ],
    visuals: [
      {
        src: './assets/projects/pixora-web.png',
        caption: {
          id: 'Halaman utama storefront Web Pixora Studio (tangkapan langsung dari server PHP lokal). APK mobile tersedia di Google Drive.',
          en: 'Pixora Studio Web storefront captured live from local PHP server. Companion Flutter APK available on Google Drive.',
        },
        badge: 'real-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Backend PHP Native dan database MySQL (`pixora_db.sql`) melayani antarmuka web sekaligus endpoint API (`api/`) yang dikonsumsi oleh aplikasi Flutter (`PixoraRepository` & `ApiClient`).',
        en: 'Native PHP backend and MySQL database serve both the web storefront/admin and JSON API endpoints (`api/`) consumed by the Flutter app (`PixoraRepository` & `ApiClient`).',
      },
      flow: [
        { label: 'Web & Flutter App', sublabel: 'Pelanggan & Admin' },
        { label: 'PHP Native + REST API', sublabel: 'Auth · Booking · Checkout' },
        { label: 'MySQL Database', sublabel: 'Paket · Order · Invoice' },
        { label: 'Invoice Digital', sublabel: 'Riwayat Pesanan' },
      ],
    },
    overview: {
      id: 'Pixora Studio adalah sistem pemesanan layanan studio dan manajemen order end-to-end yang saya bangun sebagai vendor dalam dua platform sekaligus: Web (PHP Native + MySQL) dan Mobile App (Flutter) yang berbagi basis data dan API yang sama.',
      en: 'Pixora Studio is an end-to-end studio service booking and order-management platform I built as an independent vendor across both Web (Native PHP + MySQL) and Mobile (Flutter) sharing a unified API and database.',
    },
    problemStatement: {
      id: 'Klien membutuhkan satu sistem terpadu agar pelanggan bisa melihat paket, memesan jadwal, dan menerima invoice baik lewat browser maupun aplikasi Android.',
      en: 'The client needed one unified platform allowing customers to browse packages, book sessions, and receive invoices seamlessly via web or Android.',
    },
    objectives: [
      { id: 'Membangun storefront web, panel admin, dan endpoint API terpadu pada PHP & MySQL.', en: 'Build web storefront, admin panel, and unified REST endpoints on PHP & MySQL.' },
      { id: 'Menyediakan aplikasi mobile Flutter lengkap (Splash, Login/Register, Home, Portfolio, Booking, Orders, Invoice, Profile).', en: 'Deliver a full-featured Flutter app (Splash, Auth, Home, Portfolio, Booking, Orders, Invoice, Profile).' },
    ],
    responsibilities: [
      { id: 'Merancang skema database MySQL, alur checkout/invoice web, dan endpoint API.', en: 'Designed MySQL schema, web checkout/invoice flows, and REST API endpoints.' },
      { id: 'Membangun seluruh layar aplikasi Flutter (`pixora_mobile`) beserta `ApiClient`, `TokenStorage`, dan repository layer.', en: 'Built all Flutter screens (`pixora_mobile`) with `ApiClient`, `TokenStorage`, and repository layer.' },
    ],
    keyFeatures: [
      { id: 'Autentikasi pengguna, manajemen profil, dan katalog paket layanan studio.', en: 'User authentication, profile management, and studio package catalog.' },
      { id: 'Alur booking, checkout, pelacakan status pesanan (`my_orders`), dan halaman invoice.', en: 'Booking, checkout, order tracking (`my_orders`), and digital invoice generation.' },
      { id: 'Panel admin untuk pengelolaan pesanan dan portofolio karya.', en: 'Admin panel for managing orders and studio portfolio listings.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menyamakan format respons data dan sesi autentikasi antara web PHP tradisional dan aplikasi mobile Flutter.',
          en: 'Aligning data payloads and auth sessions between a traditional PHP web app and a Flutter mobile client.',
        },
        solution: {
          id: 'Membuat lapisan `api/` JSON terpisah dengan autentikasi token (`TokenStorage`) dan formatter data terpadu di sisi Flutter.',
          en: 'Created a dedicated JSON `api/` layer with token-based auth (`TokenStorage`) and unified Flutter formatters.' },
      },
    ],
    businessImpact: [
      { id: 'Membuktikan kemampuan membangun solusi *commerce/booking* lintas platform (Web + Android APK) secara mandiri.', en: 'Demonstrated independent fullstack + mobile commerce/booking delivery (Web + Android APK).' },
    ],
    lessonsLearned: [
      { id: 'Memisahkan logika bisnis API dari tampilan HTML memudahkan ekspansi ke aplikasi mobile di kemudian hari.', en: 'Decoupling JSON API logic from HTML templates makes multi-platform mobile expansion straightforward.' },
    ],
  },
  {
    slug: 'radit-smart-home',
    name: 'Radit Smart Home',
    shortTitle: {
      id: 'Radit Smart Home — IoT Control Mobile App (Flutter + Firebase)',
      en: 'Radit Smart Home — IoT Control Mobile App (Flutter + Firebase)',
    },
    tagline: {
      id: 'Aplikasi mobile Flutter + Firebase Realtime Database untuk kontrol dan pemantauan perangkat rumah pintar secara real-time.',
      en: 'Flutter + Firebase Realtime Database mobile application for real-time smart-home device control and status monitoring.',
    },
    group: 'product-vendor',
    groupLabel: { id: 'Vendor / Mobile IoT', en: 'Vendor / Mobile IoT' },
    period: '2026',
    role: { id: 'Mobile App Developer (Vendor)', en: 'Mobile App Developer (Vendor)' },
    clientOrOrg: 'Proyek Klien / Vendor',
    techStack: ['Flutter', 'Dart', 'Firebase Realtime DB', 'IoT Control'],
    repoUrl: 'https://github.com/RifDmz/radit-smart-home',
    apkDriveLabel: 'Radit_SmartHome_Release.apk',
    visuals: [
      {
        src: './assets/projects/radit-mobile.png',
        caption: {
          id: 'Antarmuka aplikasi Flutter Radit Smart Home (tangkapan build lokal).',
          en: 'Radit Smart Home Flutter interface captured from local build.',
        },
        badge: 'real-ss',
        aspect: 'mobile',
      },
    ],
    architecture: {
      summary: {
        id: 'Aplikasi Flutter (`smart_home_page.dart`) melakukan sinkronisasi dua arah ke Firebase Realtime Database sehingga perintah sakelar dan pembacaan status perangkat langsung diperbarui secara real-time.',
        en: 'Flutter app (`smart_home_page.dart`) maintains two-way sync with Firebase Realtime Database for instant switch commands and live device-state feedback.',
      },
      flow: [
        { label: 'Flutter App', sublabel: 'Kontrol & Status UI' },
        { label: 'Firebase RTDB', sublabel: 'Sinkronisasi 2 Arah' },
        { label: 'Node Mikrokontroler', sublabel: 'Relay & Sensor Rumah' },
      ],
    },
    overview: {
      id: 'Radit Smart Home adalah aplikasi kontrol rumah pintar berbasis Flutter dan Firebase yang saya kembangkan sebagai vendor untuk mengendalikan perangkat elektronik dan memantau status sensor rumah secara real-time melalui smartphone Android.',
      en: 'Radit Smart Home is a Flutter and Firebase mobile application built as an independent vendor enabling real-time control of home appliances and sensor monitoring from Android.',
    },
    problemStatement: {
      id: 'Pengguna membutuhkan antarmuka mobile yang ringan dan responsif untuk menyalakan/mematikan perangkat serta memantau status rumah jarak jauh tanpa latensi tinggi.',
      en: 'Users needed a lightweight, responsive mobile interface to toggle appliances and check home status remotely with minimal latency.',
    },
    objectives: [
      { id: 'Menyediakan kontrol sakelar dan pemantauan status perangkat dua arah via Firebase Realtime Database.', en: 'Provide bidirectional switch control and live status sync via Firebase Realtime Database.' },
      { id: 'Menghasilkan build APK rilis Android yang stabil dan siap pasang.', en: 'Deliver a stable, install-ready Android release APK.' },
    ],
    responsibilities: [
      { id: 'Mengembangkan antarmuka Flutter, integrasi `firebase_options.dart`, serta build APK rilis Android.', en: 'Built the Flutter UI, Firebase integration, and Android release APK.' },
    ],
    keyFeatures: [
      { id: 'Sinkronisasi status perangkat real-time dua arah dengan Firebase.', en: 'Real-time bidirectional device state sync via Firebase.' },
      { id: 'Antarmuka kontrol sederhana dan cepat dioperasikan pada layar mobile.', en: 'Clean, low-friction mobile control interface.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menghindari ketidaksinkronan tombol UI ketika perangkat dikendalikan dari lebih dari satu perangkat.',
          en: 'Preventing stale toggle states when controlled from multiple devices simultaneously.',
        },
        solution: {
          id: 'Mengikat state UI langsung pada stream listener Firebase Realtime Database sehingga seluruh perangkat selalu sinkron.',
          en: 'Bound UI controls directly to Firebase Realtime Database streams so all connected clients stay synchronized.' },
      },
    ],
    businessImpact: [
      { id: 'Memberikan pengalaman kontrol perangkat IoT instan yang langsung siap pakai dalam bentuk APK rilis.', en: 'Delivered instant IoT remote control packaged as a ready-to-install release APK.' },
    ],
    lessonsLearned: [
      { id: 'Pola *stream-driven UI* pada Flutter sangat ideal untuk aplikasi yang membutuhkan pembaruan status real-time.', en: 'Stream-driven Flutter UI patterns excel for real-time operational dashboards and controls.' },
    ],
  },
  {
    slug: 'monitoring-hidroponik',
    name: 'Monitoring Hidroponik',
    shortTitle: {
      id: 'Monitoring Nutrisi Hidroponik — Web IoT Real-Time',
      en: 'Hydroponics Nutrient Monitoring — Real-Time IoT Web',
    },
    tagline: {
      id: 'Dashboard web pemantauan nutrisi hidroponik (pH, TDS, suhu air, suhu ruangan) secara real-time dengan klasifikasi status otomatis dan halaman riwayat.',
      en: 'Real-time hydroponics nutrient web dashboard tracking pH, TDS, water temperature, and ambient temperature with automated status alerts and history logs.',
    },
    group: 'product-vendor',
    groupLabel: { id: 'Vendor / Web IoT', en: 'Vendor / Web IoT' },
    period: '2026',
    role: { id: 'Frontend & IoT Web Developer (Vendor)', en: 'Frontend & IoT Web Developer (Vendor)' },
    clientOrOrg: 'Proyek Klien / Vendor',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase RTDB', 'Responsive UI'],
    repoUrl: 'https://github.com/RifDmz/monitoring-hidroponik-web',
    visuals: [
      {
        src: './assets/projects/hidroponik-web.png',
        caption: {
          id: 'Tampilan dashboard Monitoring Nutrisi Hidroponik dijalankan lokal dengan pembacaan pH, TDS, suhu air, dan suhu ruangan.',
          en: 'Hydroponics Nutrient Monitoring dashboard captured live locally displaying pH, TDS, water temp, and room temp.',
        },
        badge: 'real-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Web client ringan tanpa framework berat yang membaca data telemetry sensor hidroponik secara real-time, mengevaluasi status nutrisi (Normal / Perlu Perhatian), dan menampilkan halaman riwayat (`riwayat.html`).',
        en: 'Lightweight framework-free web client consuming live hydroponic telemetry, evaluating nutrient status thresholds (Optimal / Attention Required), and rendering history logs (`riwayat.html`).',
      },
      flow: [
        { label: 'Sensor Hidroponik', sublabel: 'pH · TDS · Suhu Air/Ruang' },
        { label: 'Cloud Telemetry', sublabel: 'Real-Time Sync' },
        { label: 'Web Dashboard', sublabel: 'Status Otomatis & Riwayat' },
      ],
    },
    overview: {
      id: 'Monitoring Nutrisi Hidroponik adalah aplikasi web pemantauan real-time yang saya kembangkan sebagai vendor untuk membantu pengelola hidroponik memantau kadar pH, TDS (ppm), suhu air, dan suhu ruangan sekaligus melihat diagnosa parameter yang perlu penyesuaian.',
      en: 'Hydroponics Nutrient Monitoring is a real-time web dashboard built as a vendor enabling growers to monitor pH, TDS (ppm), water temperature, and ambient temperature alongside instant diagnostic alerts.',
    },
    problemStatement: {
      id: 'Ketidakseimbangan pH dan kepekatan nutrisi (TDS) pada instalasi hidroponik dapat menghambat pertumbuhan tanaman jika tidak segera diketahui.',
      en: 'Imbalanced pH or nutrient concentration (TDS) in hydroponic setups can quickly stunt crop growth if unnoticed.',
    },
    objectives: [
      { id: 'Menyajikan 4 parameter vital hidroponik dalam antarmuka web yang bersih dan mudah dipahami dalam sekali pandang.', en: 'Present all 4 vital hydroponic metrics in a clear, glanceable web interface.' },
      { id: 'Menampilkan diagnosa spesifik parameter mana yang terlalu rendah/tinggi beserta riwayat pengukuran.', en: 'Surface specific diagnostic messages for out-of-range parameters along with historical logs.' },
    ],
    responsibilities: [
      { id: 'Merancang UI/UX dashboard status warna adaptif (`safe-theme` / `warning`), logika klasifikasi ambang batas, dan halaman riwayat.', en: 'Designed adaptive status UI themes, threshold classification logic, and historical views.' },
    ],
    keyFeatures: [
      { id: 'Kartu status nutrisi adaptif lengkap dengan daftar parameter yang perlu diperhatikan.', en: 'Adaptive nutrient-status hero card listing specific out-of-range diagnostics.' },
      { id: 'Pemantauan 4 metrik real-time: pH larutan, TDS (ppm), suhu air, dan suhu ruangan.', en: 'Live tracking of 4 metrics: solution pH, TDS (ppm), water temp, and room temp.' },
      { id: 'Halaman riwayat pengukuran terpisah (`riwayat.html`) yang responsif.', en: 'Dedicated responsive measurement history view (`riwayat.html`).' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menyajikan data multi-sensor agar langsung terbaca oleh petani/operator tanpa kebingungan membaca tabel mentah.',
          en: 'Making multi-sensor readings immediately interpretable for non-technical growers.',
        },
        solution: {
          id: 'Menggunakan kode warna status yang jelas serta daftar poin tindakan spesifik saat salah satu parameter keluar batas optimal.',
          en: 'Applied clear status color coding and bulleted diagnostic messages whenever any metric drifts out of bounds.' },
      },
    ],
    businessImpact: [
      { id: 'Mempercepat deteksi dini ketidakseimbangan nutrisi hidroponik melalui browser desktop maupun ponsel.', en: 'Accelerated early detection of hydroponic nutrient imbalances across desktop and mobile browsers.' },
    ],
    lessonsLearned: [
      { id: 'Visualisasi status berbasis prioritas (masalah utama di atas, detail metrik di bawah) sangat efektif untuk dashboard operasional.', en: 'Priority-first status hierarchy (actionable alert on top, detailed metrics below) makes operational dashboards far more useful.' },
    ],
  },
  {
    slug: 'lansiacare',
    name: 'LansiaCare',
    shortTitle: {
      id: 'LansiaCare — Elderly IoT Monitoring System (Express.js + Web)',
      en: 'LansiaCare — Elderly IoT Monitoring System (Express.js + Web)',
    },
    tagline: {
      id: 'Sistem pemantauan kesehatan & deteksi jatuh lansia berbasis Node.js/Express, Firebase Realtime Database, dan web dashboard dengan peringatan dini.',
      en: 'Elderly health & fall-detection IoT monitoring platform built with Node.js/Express, Firebase Realtime Database, and an alert-driven web dashboard.',
    },
    group: 'product-vendor',
    groupLabel: { id: 'Vendor / Fullstack IoT', en: 'Vendor / Fullstack IoT' },
    period: '2026',
    role: { id: 'Fullstack Web Developer (Vendor)', en: 'Fullstack Web Developer (Vendor)' },
    clientOrOrg: 'Proyek Klien / Vendor',
    techStack: ['Node.js', 'Express.js', 'Firebase RTDB', 'HTML5 / CSS3', 'JavaScript'],
    repoUrl: 'https://github.com/RifDmz/lansia-monitoring-system',
    visuals: [
      {
        src: './assets/projects/lansia-web.png',
        caption: {
          id: 'Dashboard LansiaCare menampilkan suhu tubuh, detak jantung (MAX30100), SpO2, status jatuh, dan orientasi pitch/roll (dummy demo).',
          en: 'LansiaCare dashboard showing body temperature, heart rate (MAX30100), SpO2, fall status, and pitch/roll orientation (dummy demo).',
        },
        badge: 'dummy-ss',
        aspect: 'desktop',
      },
    ],
    architecture: {
      summary: {
        id: 'Perangkat wearable lansia mengirim data vital (suhu, BPM, SpO2) dan sensor akselerometer/giroskop (pitch/roll, deteksi jatuh) melalui backend Express.js & Firebase Realtime Database menuju dashboard web caregiver.',
        en: 'Wearable sensors transmit vital signs (temperature, BPM, SpO2) and orientation/fall data through an Express.js backend & Firebase Realtime Database to the caregiver web dashboard.',
      },
      flow: [
        { label: 'Wearable Sensor', sublabel: 'MAX30100 · Suhu · IMU' },
        { label: 'Express.js + Firebase', sublabel: 'Ingest & Realtime Sync' },
        { label: 'LansiaCare Dashboard', sublabel: 'Alert Jatuh & Riwayat' },
      ],
    },
    overview: {
      id: 'LansiaCare adalah sistem pemantauan lansia berbasis IoT yang terdiri dari backend Node.js/Express dan dashboard web pemantauan real-time. Sistem menampilkan suhu tubuh, detak jantung (BPM), saturasi oksigen (SpO2), serta deteksi jatuh berbasis orientasi pitch/roll lengkap dengan kotak peringatan dini.',
      en: 'LansiaCare is an IoT elderly monitoring platform pairing a Node.js/Express backend with a real-time caregiver web dashboard tracking body temperature, heart rate (BPM), SpO2, and pitch/roll fall detection with instant alerts.',
    },
    problemStatement: {
      id: 'Keluarga atau pendamping lansia tidak selalu berada di lokasi yang sama, sehingga insiden jatuh atau anomali tanda vital berisiko terlambat ditangani.',
      en: 'Caregivers cannot always be physically present, risking delayed response during falls or vital-sign anomalies.',
    },
    objectives: [
      { id: 'Menyediakan backend Express.js dan dashboard web real-time untuk pemantauan vital dan deteksi jatuh.', en: 'Deliver an Express.js backend and real-time caregiver dashboard for vitals and fall alerts.' },
      { id: 'Menampilkan status kondisi dan peringatan visual mencolok saat anomali terdeteksi.', en: 'Provide high-visibility alert states whenever anomalies or falls occur.' },
    ],
    responsibilities: [
      { id: 'Membangun layanan backend Node.js/Express dan antarmuka dashboard web (`Dashboard` & `Riwayat`) terhubung Firebase.', en: 'Built the Node.js/Express backend service and Firebase-connected web dashboard (`Dashboard` & `History`).' },
    ],
    keyFeatures: [
      { id: 'Pemantauan vital real-time: Suhu tubuh (°C), Detak Jantung (BPM), dan SpO2 (%).', en: 'Live vital tracking: Body Temperature (°C), Heart Rate (BPM), and SpO2 (%).' },
      { id: 'Indikator deteksi jatuh beserta sudut kemiringan Pitch dan Roll.', en: 'Fall-detection status paired with Pitch and Roll tilt telemetry.' },
      { id: 'Banner peringatan adaptif dan navigasi halaman Riwayat.', en: 'Adaptive alert banners and integrated History view.' },
    ],
    challengesAndSolutions: [
      {
        challenge: {
          id: 'Menampilkan 6 metrik klinis/sensor berbeda dalam satu layar agar tetap tenang, jelas, dan cepat dibaca saat darurat.',
          en: 'Displaying 6 distinct sensor metrics on one screen while remaining calm and instantly scannable in emergencies.',
        },
        solution: {
          id: 'Mengelompokkan alert status di bagian atas diikuti grid kartu metrik berkontras tinggi dengan satuan jelas.',
          en: 'Placed a prominent status alert banner above a high-contrast metric card grid with explicit units.' },
      },
    ],
    businessImpact: [
      { id: 'Membuktikan kemampuan membangun sistem pemantauan real-time fullstack berbasis Node.js/Express dan Firebase.', en: 'Demonstrated fullstack real-time monitoring capabilities using Node.js/Express and Firebase.' },
    ],
    lessonsLearned: [
      { id: 'Pada sistem peringatan dini, kejelasan status koneksi (*Menunggu Data* vs *Normal* vs *Bahaya*) mencegah rasa aman palsu.', en: 'In alerting systems, distinguishing Waiting/Offline vs Normal vs Danger states prevents false reassurance.' },
    ],
  },
];

export const projectBySlug = (slug: string): ProjectItem | undefined =>
  projects.find((p) => p.slug === slug);
