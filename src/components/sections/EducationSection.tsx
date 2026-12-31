import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';

export const EducationSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const edu = profile.education;

  return (
    <section
      id="education"
      className="scroll-mt-20 bg-[#e9eef6] py-20 text-[#02122f] sm:py-24 dark:bg-[#0b1b34] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 border-b border-[#495b7d]/25 pb-5 sm:flex-row sm:items-end dark:border-[#8ba3c5]/25">
          <div>
            <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">05</span>
            <h2 className="mt-0.5 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">P</span>endidikan &amp;{' '}
              <span className="editorial-ini">O</span>rganisasi
            </h2>
          </div>
          <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">
            2022 – 2026
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="tactile-card rounded-2xl bg-[#faf8f2] p-6 lg:col-span-7 dark:bg-[#0d1d38]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#02122f] dark:text-[#f0ecdd]">
                  {t(edu.degree)}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-[#495b7d] dark:text-[#8ba3c5]">
                  {edu.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                  {t(edu.period)}
                </p>
              </div>
              <div className="rounded-xl border-2 border-[#02122f] bg-[#f0ecdd] px-3.5 py-2 text-right dark:border-[#8ba3c5] dark:bg-[#23354d]">
                <div className="font-display text-lg font-bold text-[#02122f] dark:text-[#f0ecdd]">
                  {edu.gpa}
                </div>
                <div className="font-mono text-[10px] text-[#495b7d] dark:text-[#8ba3c5]">
                  {lang === 'id' ? '7 Semester' : '7 Semesters'}
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-[#23354d] dark:text-[#d4deec]">
              {edu.highlights.map((h, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#495b7d] dark:bg-[#8ba3c5]" />
                  <span>{t(h)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-5">
            {profile.organizations.map((org, idx) => (
              <div
                key={idx}
                className="tactile-card rounded-2xl bg-[#faf8f2] p-5 dark:bg-[#0d1d38]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-[#02122f] dark:text-[#f0ecdd]">
                    {t(org.role)}
                  </h4>
                  <span className="shrink-0 font-mono text-[11px] text-[#495b7d] dark:text-[#8ba3c5]">
                    {org.period}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[#495b7d] dark:text-[#8ba3c5]">
                  {org.org}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#23354d] dark:text-[#d4deec]">
                  {t(org.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
