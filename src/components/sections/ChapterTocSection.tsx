import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToSection } from '../../utils/scroll';

export const ChapterTocSection: React.FC = () => {
  const { lang } = useLanguage();

  const chapters = [
    {
      num: '01',
      target: 'spotlight',
      title: lang === 'id' ? 'Ekosistem RSPC-BURN & EMR' : 'RSPC-BURN & EMR Spotlight',
      meta: lang === 'id' ? '4 sistem rumah sakit' : '4 hospital systems',
    },
    {
      num: '02',
      target: 'showcase-deck',
      title: lang === 'id' ? 'Mobile Flutter & Hardware IoT' : 'Flutter Mobile & IoT Stage',
      meta: lang === 'id' ? '6 APK + perangkat' : '6 APKs + hardware',
    },
    {
      num: '03',
      target: 'projects',
      title: lang === 'id' ? 'Seluruh Proyek & Studi Kasus' : 'All Projects & Case Studies',
      meta: lang === 'id' ? '14 proyek' : '14 projects',
    },
    {
      num: '04',
      target: 'experience',
      title: lang === 'id' ? 'Pengalaman Kerja' : 'Work Experience',
      meta: lang === 'id' ? '5 peran' : '5 roles',
    },
    {
      num: '05',
      target: 'education',
      title: lang === 'id' ? 'Pendidikan, Organisasi & Publikasi' : 'Education, Leadership & Publication',
      meta: lang === 'id' ? 'IPK 3,82 · DOI 2026' : 'GPA 3.82 · DOI 2026',
    },
  ];

  return (
    <section
      id="toc"
      className="relative overflow-hidden bg-[#02122f] py-24 text-[#f0ecdd] sm:py-28"
    >
      {/* Bespoke Deep Storm/Oxford Atmospheric Myth Backdrop */}
      <img
        src="./assets/art/toc-storm.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(2,18,47,0.18), rgba(2,18,47,0.72) 85%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-6 sm:px-8">
        <h2 className="text-center font-display text-4xl font-bold text-[#f0ecdd] sm:text-5xl">
          <span className="editorial-ini editorial-ini-light">T</span>able of{' '}
          <span className="editorial-ini editorial-ini-light">C</span>ontents
        </h2>

        <div className="mt-12 divide-y divide-[#8ba3c5]/25 border-y border-[#8ba3c5]/25">
          {chapters.map((ch) => (
            <button
              key={ch.num}
              type="button"
              onClick={() => scrollToSection(ch.target)}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-all duration-300 hover:pl-4"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-mono text-sm font-medium text-[#8ba3c5] transition-colors group-hover:text-[#f0ecdd]">
                  {ch.num}
                </span>
                <span className="font-display text-xl font-semibold text-[#f0ecdd] transition-colors group-hover:text-[#8ba3c5] sm:text-2xl">
                  {ch.title}
                </span>
              </div>
              <span className="shrink-0 text-xs text-[#8ba3c5]/90 sm:text-sm">{ch.meta}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
