import React from 'react';
import { Download, FolderDown, Github, Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';
import { APK_DRIVE_FOLDER_URL } from './ShowcaseDeckSection';

export const ContactSection: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="scroll-mt-20 relative flex min-h-[72svh] items-center justify-center overflow-hidden bg-[#02122f] py-24 text-[#f0ecdd]"
    >
      <img
        src="./assets/art/toc-storm.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-75"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(2,18,47,0.22), rgba(2,18,47,0.82) 85%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center sm:px-8">
        <h2 className="font-display text-4xl font-bold text-[#f0ecdd] sm:text-6xl">
          <span className="editorial-ini editorial-ini-light">M</span>ari{' '}
          <span className="editorial-ini editorial-ini-light">B</span>erkenalan
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#d4deec] sm:text-base">
          {lang === 'id'
            ? 'Terbuka untuk peluang Fullstack Developer, Flutter Mobile App Developer, integrasi sistem, maupun proyek kolaborasi teknis.'
            : 'Open to Fullstack Developer, Flutter Mobile App Developer, system integration roles, and technical collaborations.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#f0ecdd] bg-[#f0ecdd] px-5 py-2.5 text-xs font-bold text-[#02122f] transition-transform hover:-translate-y-0.5 hover:bg-white"
          >
            <Mail className="h-4 w-4" />
            <span>Email</span>
          </a>

          <a
            href={profile.cvUrl}
            download="CV_Riftian_Dimas_Adriano_2026.pdf"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#8ba3c5]/70 bg-[#23354d]/80 px-5 py-2.5 text-xs font-bold text-[#f0ecdd] transition-all hover:-translate-y-0.5 hover:border-[#f0ecdd]"
          >
            <Download className="h-4 w-4" />
            <span>{lang === 'id' ? 'Unduh CV (PDF)' : 'Download CV (PDF)'}</span>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#8ba3c5]/70 bg-[#23354d]/80 px-5 py-2.5 text-xs font-bold text-[#f0ecdd] transition-all hover:-translate-y-0.5 hover:border-[#f0ecdd]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#8ba3c5]/70 bg-[#23354d]/80 px-5 py-2.5 text-xs font-bold text-[#f0ecdd] transition-all hover:-translate-y-0.5 hover:border-[#f0ecdd]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
          </a>

          <a
            href={APK_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#8ba3c5]/70 bg-[#23354d]/80 px-5 py-2.5 text-xs font-bold text-[#f0ecdd] transition-all hover:-translate-y-0.5 hover:border-[#f0ecdd]"
          >
            <FolderDown className="h-4 w-4" />
            <span>{lang === 'id' ? 'Folder APK (Drive)' : 'APK Vault (Drive)'}</span>
          </a>
        </div>

        <p className="mt-10 font-mono text-xs text-[#8ba3c5]">
          {profile.name} · {profile.email} · {profile.location}
        </p>
      </div>
    </section>
  );
};
