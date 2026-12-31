import type { LocalizedText } from '../context/LanguageContext';

export type SkillProficiency = 'proven' | 'learning';

export interface SkillItem {
  name: string;
  status: SkillProficiency;
  context?: LocalizedText;
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  icon: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: { id: 'Frontend', en: 'Frontend' },
    icon: 'Layout',
    skills: [
      { name: 'HTML5 & CSS3', status: 'proven', context: { id: 'RSPC-BURN, KonsulTask, Hidroponik, LansiaCare', en: 'RSPC-BURN, KonsulTask, Hydroponics, LansiaCare' } },
      { name: 'JavaScript (ES6+)', status: 'proven', context: { id: 'RSPC-BURN, KonsulTask, SIRAJIN, SIDAKK', en: 'RSPC-BURN, KonsulTask, SIRAJIN, SIDAKK' } },
      { name: 'Tailwind CSS', status: 'proven', context: { id: 'Portfolio & UI Modern', en: 'Portfolio & Modern UI' } },
      { name: 'React & TypeScript', status: 'proven', context: { id: 'Web SPA & Aplikasi Portofolio', en: 'Web SPAs & Portfolio App' } },
      { name: 'Next.js', status: 'learning', context: { id: 'Eksplorasi SSR & App Router', en: 'Exploring SSR & App Router' } },
    ],
  },
  {
    id: 'backend',
    title: { id: 'Backend', en: 'Backend' },
    icon: 'Server',
    skills: [
      { name: 'PHP Native (8.x)', status: 'proven', context: { id: 'EMR/SIMRS, SIDAKK, SIRAJIN, SIPPI, Pixora', en: 'EMR/SIMRS, SIDAKK, SIRAJIN, SIPPI, Pixora' } },
      { name: 'CodeIgniter 4', status: 'proven', context: { id: 'SOLUSAM Backend', en: 'SOLUSAM Backend' } },
      { name: 'Node.js & Express.js', status: 'proven', context: { id: 'LansiaCare Backend', en: 'LansiaCare Backend' } },
      { name: 'Laravel', status: 'learning', context: { id: 'Pengembangan lanjutan & ekosistem Eloquent', en: 'Furthering Eloquent & ecosystem mastery' } },
      { name: 'Role-Based Access Control (RBAC)', status: 'proven', context: { id: 'SIDAKK, SIRAJIN, SIPPI', en: 'SIDAKK, SIRAJIN, SIPPI' } },
    ],
  },
  {
    id: 'mobile',
    title: { id: 'Mobile Development', en: 'Mobile Development' },
    icon: 'Smartphone',
    skills: [
      { name: 'Flutter & Dart', status: 'proven', context: { id: 'Galerima, SOLUSAM, MASKUY, WATRIC, Mujaer, Radit, Pixora', en: 'Galerima, SOLUSAM, MASKUY, WATRIC, Mujaer, Radit, Pixora' } },
      { name: 'Riverpod & GoRouter', status: 'proven', context: { id: 'Flutter SOLUSAM', en: 'Flutter SOLUSAM' } },
      { name: 'Kotlin MethodChannel (Android)', status: 'proven', context: { id: 'Galerima USB PTP Canon EOS 1100D', en: 'Galerima USB PTP Canon EOS 1100D' } },
      { name: 'Offline-First Mobile Architecture', status: 'proven', context: { id: 'Galerima Photobooth & IPP Printing', en: 'Galerima Photobooth & IPP Printing' } },
      { name: 'Flutter CI/CD & Store Publishing', status: 'learning', context: { id: 'Otomatisasi rilis Play Store', en: 'Play Store release automation' } },
    ],
  },
  {
    id: 'database',
    title: { id: 'Database', en: 'Database' },
    icon: 'Database',
    skills: [
      { name: 'Oracle Database', status: 'proven', context: { id: 'EMR/SIMRS RS Pelabuhan Cirebon', en: 'RS Pelabuhan Cirebon EMR/SIMRS' } },
      { name: 'MySQL / MariaDB', status: 'proven', context: { id: 'SIDAKK, SIRAJIN, SOLUSAM, Pixora', en: 'SIDAKK, SIRAJIN, SOLUSAM, Pixora' } },
      { name: 'SQLite (PDO)', status: 'proven', context: { id: 'SIPPI RSPC (Zero-dependency local DB)', en: 'SIPPI RSPC (Zero-dependency local DB)' } },
      { name: 'PostgreSQL & Supabase', status: 'proven', context: { id: 'KonsulTask Dashboard v2 & Akademik', en: 'KonsulTask Dashboard v2 & Academic' } },
      { name: 'Firebase Realtime Database', status: 'proven', context: { id: 'WATRIC, Mujaer, Radit, Hidroponik, LansiaCare', en: 'WATRIC, Mujaer, Radit, Hydroponics, LansiaCare' } },
    ],
  },
  {
    id: 'api',
    title: { id: 'API Integration', en: 'API Integration' },
    icon: 'Webhook',
    skills: [
      { name: 'REST API Design & Consumption', status: 'proven', context: { id: 'SIMPERS → SIRAJIN, SOLUSAM Dio Client, Pixora', en: 'SIMPERS → SIRAJIN, SOLUSAM Dio Client, Pixora' } },
      { name: 'Google Drive & OAuth2 API', status: 'proven', context: { id: 'Galerima Photobooth Cloud Upload', en: 'Galerima Photobooth Cloud Upload' } },
      { name: 'HTTP / JSON Telemetry Ingestion', status: 'proven', context: { id: 'ESP32 → Firebase & Web Endpoints', en: 'ESP32 → Firebase & Web Endpoints' } },
      { name: 'Webhook & Payment Gateway Flow', status: 'learning', context: { id: 'Integrasi transaksi ritel/distributor', en: 'Retail/distributor transaction integration' } },
    ],
  },
  {
    id: 'iot',
    title: { id: 'Internet of Things', en: 'Internet of Things' },
    icon: 'Cpu',
    skills: [
      { name: 'ESP32 & Arduino C++', status: 'proven', context: { id: 'WATRIC, Smart Egg Incubator', en: 'WATRIC, Smart Egg Incubator' } },
      { name: 'Integrasi Sensor (pH, TDS, Suhu, DHT)', status: 'proven', context: { id: 'WATRIC, Hidroponik, Mujaer, Inkubator', en: 'WATRIC, Hydroponics, Mujaer, Incubator' } },
      { name: 'HTTP & MQTT Telemetry', status: 'proven', context: { id: 'Real-time IoT Monitoring', en: 'Real-time IoT Monitoring' } },
      { name: 'Hardware Calibration & Troubleshooting', status: 'proven', context: { id: 'PDAM Pemalang & Desa Muntang', en: 'PDAM Pemalang & Desa Muntang' } },
    ],
  },
  {
    id: 'ai',
    title: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    icon: 'BrainCircuit',
    skills: [
      { name: 'Decision-Tree Rule Classification', status: 'proven', context: { id: 'Klasifikasi kelayakan air WATRIC', en: 'WATRIC water feasibility classification' } },
      { name: 'Machine Learning Fundamentals (Python)', status: 'proven', context: { id: 'Mata kuliah & proyek analitik data', en: 'Coursework & data analytics projects' } },
      { name: 'LLM Integration & Prompt Engineering', status: 'learning', context: { id: 'Otomatisasi alur kerja bisnis', en: 'Business workflow automation' } },
    ],
  },
  {
    id: 'pm',
    title: { id: 'Project Management', en: 'Project Management' },
    icon: 'Kanban',
    skills: [
      { name: 'Scope, Timeline & Task Breakdown', status: 'proven', context: { id: 'PM WATRIC (5 orang) & MASKUY', en: 'PM WATRIC (5-person team) & MASKUY' } },
      { name: 'Stakeholder Requirement Gathering', status: 'proven', context: { id: 'Komite Keperawatan RSPC & Klien Vendor', en: 'RSPC Nursing Committee & Vendor Clients' } },
      { name: 'Risk & Change Request Handling', status: 'proven', context: { id: 'MASKUY & RSPC-BURN Iteration', en: 'MASKUY & RSPC-BURN Iteration' } },
    ],
  },
  {
    id: 'docs',
    title: { id: 'Technical Documentation', en: 'Technical Documentation' },
    icon: 'FileText',
    skills: [
      { name: 'SKPL, DPPL, DUPL & User Manual', status: 'proven', context: { id: 'Dokumentasi lengkap MASKUY', en: 'Complete MASKUY engineering docs' } },
      { name: 'ERD, DFD & Architecture Diagrams', status: 'proven', context: { id: 'Draw.io, Galerima, RSPC-BURN', en: 'Draw.io, Galerima, RSPC-BURN' } },
      { name: 'Deployment & Testing Guides (SPO/UAT)', status: 'proven', context: { id: 'SIDAKK, SIPPI, SIRAJIN', en: 'SIDAKK, SIPPI, SIRAJIN' } },
    ],
  },
  {
    id: 'tools',
    title: { id: 'Developer Tools', en: 'Developer Tools' },
    icon: 'Wrench',
    skills: [
      { name: 'Git & GitHub', status: 'proven', context: { id: 'Kolaborasi EMR RSPC, RSPC-BURN, SOLUSAM', en: 'EMR RSPC, RSPC-BURN, SOLUSAM collaboration' } },
      { name: 'XAMPP, Laragon & Apache LAN Setup', status: 'proven', context: { id: 'Deployment lokal RS Pelabuhan Cirebon', en: 'RS Pelabuhan Cirebon intranet deployment' } },
      { name: 'VS Code, Android Studio & SQL Developer', status: 'proven', context: { id: 'Daily fullstack & mobile workflow', en: 'Daily fullstack & mobile workflow' } },
      { name: 'Docker & Automated Testing Pipelines', status: 'learning', context: { id: 'Standarisasi environment produksi', en: 'Standardizing production environments' } },
    ],
  },
];
