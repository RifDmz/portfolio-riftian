import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { publicationsAndCredentials } from '../../data/certifications';

export const CertificationsSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="publications"
      className="scroll-mt-20 bg-[#f0ecdd] py-20 text-[#02122f] sm:py-24 dark:bg-[#06152e] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 border-b border-[#495b7d]/25 pb-5 sm:flex-row sm:items-end dark:border-[#8ba3c5]/25">
          <div>
            <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">05b</span>
            <h2 className="mt-0.5 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">P</span>ublikasi &amp;{' '}
              <span className="editorial-ini">K</span>redensial
            </h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {publicationsAndCredentials.map((item) => (
            <article
              key={item.id}
              className="tactile-card flex flex-col justify-between rounded-2xl bg-[#faf8f2] p-5 dark:bg-[#0d1d38]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full border border-[#495b7d]/35 bg-[#e9eef6] px-2.5 py-0.5 font-medium text-[#23354d] dark:bg-[#23354d] dark:text-[#f0ecdd]">
                    {t(item.categoryLabel)}
                  </span>
                  <span className="font-mono text-[#495b7d] dark:text-[#8ba3c5]">{item.year}</span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold leading-snug text-[#02122f] dark:text-[#f0ecdd]">
                  {t(item.title)}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#495b7d] dark:text-[#8ba3c5]">
                  {item.publisher}
                </p>

                {item.citation && (
                  <p className="mt-2.5 rounded-xl bg-[#f0ecdd] p-2.5 text-[11px] leading-relaxed text-[#23354d] dark:bg-[#172840] dark:text-[#d4deec]">
                    {item.citation}
                  </p>
                )}

                <ul className="mt-3 space-y-1.5 text-xs text-[#23354d] dark:text-[#d4deec]">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#495b7d] dark:bg-[#8ba3c5]" />
                      <span>{t(h)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.url && (
                <div className="mt-4 border-t border-[#495b7d]/20 pt-3">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#23354d] underline underline-offset-4 hover:text-[#02122f] dark:text-[#8ba3c5] dark:hover:text-[#f0ecdd]"
                  >
                    <span>DOI: {item.doi}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
