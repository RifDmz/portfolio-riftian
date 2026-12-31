import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Lock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';

export const FlagshipSpotlightSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const spotlightSlugs = ['sirajin', 'sidakk', 'sippi', 'emr-simrs'];
  const items = spotlightSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [activeSlug, setActiveSlug] = useState(items[0].slug);
  const current = items.find((i) => i.slug === activeSlug) || items[0];

  return (
    <section
      id="spotlight"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-br from-[#23354d] via-[#172840] to-[#02122f] py-20 text-[#f0ecdd] sm:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(240,236,221,0.14), transparent 44%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs text-[#8ba3c5]">01 · RS Pelabuhan Cirebon (IHC)</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#f0ecdd] sm:text-4xl">
              <span className="editorial-ini editorial-ini-light">R</span>SPC-BURN &amp;{' '}
              <span className="editorial-ini editorial-ini-light">E</span>MR/SIMRS
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#8ba3c5]/40 bg-[#02122f]/60 px-3 py-1 text-xs text-[#8ba3c5] md:self-auto">
            <Lock className="h-3 w-3" />
            <span>
              {lang === 'id' ? 'Data Simulasi / 0 Data Pasien Asli' : 'Demo Data / 0 Real Patient Data'}
            </span>
          </span>
        </div>

        {/* Clean Switcher Pills */}
        <div className="mb-8 flex flex-wrap gap-2.5">
          {items.map((item) => {
            const active = item.slug === current.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActiveSlug(item.slug)}
                className={`cursor-pointer rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? 'border-[#f0ecdd] bg-[#f0ecdd] text-[#02122f]'
                    : 'border-[#8ba3c5]/45 bg-transparent text-[#f0ecdd] hover:border-[#f0ecdd]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Spotlight */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border-2 border-[#8ba3c5]/50 bg-[#02122f] p-2 shadow-[8px_8px_0_rgba(2,18,47,0.6)]">
              <img
                src={current.visuals[0]?.src}
                alt={current.name}
                className="w-full rounded-xl object-cover object-top"
              />
              <p className="mt-2 px-2 pb-1 text-xs text-[#8ba3c5]">
                {current.visuals[0] ? t(current.visuals[0].caption) : ''}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-bold text-[#f0ecdd]">
              {t(current.shortTitle)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#d4deec]">{t(current.overview)}</p>

            <ul className="mt-5 space-y-2 text-sm text-[#f0ecdd]/90">
              {current.keyFeatures.slice(0, 4).map((feat, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8ba3c5]" />
                  <span>{t(feat)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {current.techStack.map((st) => (
                <span
                  key={st}
                  className="rounded-full border border-[#8ba3c5]/35 bg-[#02122f]/60 px-3 py-0.5 text-xs text-[#f0ecdd]"
                >
                  {st}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <Link
                to={`/projects/${current.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#f0ecdd] bg-[#f0ecdd] px-5 py-2 text-xs font-bold text-[#02122f] transition-transform hover:-translate-y-0.5 hover:bg-white"
              >
                <span>{lang === 'id' ? 'Baca studi kasus lengkap' : 'Read full case study'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
