import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { experiences } from '../../data/experience';

export const ExperienceSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-gradient-to-b from-[#f0ecdd] via-[#f5f2e6] to-[#e9eef6] py-20 text-[#02122f] sm:py-24 dark:from-[#06152e] dark:via-[#081933] dark:to-[#0d1d38] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 border-b border-[#495b7d]/25 pb-5 sm:flex-row sm:items-end dark:border-[#8ba3c5]/25">
          <div>
            <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">04</span>
            <h2 className="mt-0.5 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">P</span>engalaman{' '}
              <span className="editorial-ini">K</span>erja
            </h2>
          </div>
          <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">
            {lang === 'id' ? 'magang, produk & freelance' : 'internships, venture & freelance'}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className={`tactile-card rounded-2xl bg-[#faf8f2] p-6 dark:bg-[#0d1d38] ${
                idx === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#02122f] dark:text-[#f0ecdd]">
                    {exp.company}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#495b7d] dark:text-[#8ba3c5]">
                      {t(exp.role)}
                    </span>
                    <span className="rounded-full border border-[#495b7d]/35 bg-[#f0ecdd] px-2.5 py-0.5 text-[11px] font-medium text-[#23354d] dark:bg-[#23354d] dark:text-[#f0ecdd]">
                      {t(exp.type)}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-left sm:text-right">
                  <div className="rounded-full border border-[#495b7d]/40 bg-[#e9eef6] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#23354d] dark:bg-[#23354d] dark:text-[#f0ecdd]">
                    {t(exp.period)}
                  </div>
                  <div className="mt-1 text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                    {exp.location}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#23354d] dark:text-[#d4deec]">
                {t(exp.summary)}
              </p>

              <ul className="mt-4 space-y-1.5 text-sm text-[#23354d] dark:text-[#d4deec]">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#495b7d] dark:bg-[#8ba3c5]" />
                    <span>{t(h)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#495b7d]/35 bg-[#f0ecdd] px-2.5 py-0.5 text-[11px] font-medium text-[#23354d] dark:border-[#8ba3c5]/30 dark:bg-[#172840] dark:text-[#f0ecdd]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
