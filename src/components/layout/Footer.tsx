import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';

export const Footer: React.FC = () => {
  const { lang } = useLanguage();
  return (
    <footer className="no-print border-t border-[#8ba3c5]/20 bg-[#02122f] py-6 text-[#8ba3c5]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 font-mono text-[11px] sm:flex-row sm:px-6 lg:px-8">
        <div>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </div>
        <div>
          {lang === 'id'
            ? 'Portofolio Formal Universal · Fullstack, Mobile & IoT Engineering · Offline-Ready'
            : 'Universal Engineering Portfolio · Fullstack, Mobile & IoT · Offline-Ready'}
        </div>
      </div>
    </footer>
  );
};
