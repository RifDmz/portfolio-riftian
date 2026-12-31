import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FolderDown,
  Github,
  Smartphone,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { projects } from '../../data/projects';

export const APK_DRIVE_FOLDER_URL =
  'https://drive.google.com/drive/folders/1gV6VbFhJ4eb6G1trDpNcypApnke3q0JI';

export const ShowcaseDeckSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const deckSlugs = [
    'galerima-photobooth',
    'maskuy',
    'radit-smart-home',
    'monitoring-mujaer',
    'solusam',
    'watric',
  ];
  const deckItems = deckSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % deckItems.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused, deckItems.length]);

  const current = deckItems[active];

  return (
    <section
      id="showcase-deck"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#f0ecdd] via-[#f5f2e6] to-[#e9eef6] py-20 text-[#02122f] sm:py-24 dark:from-[#02122f] dark:via-[#081933] dark:to-[#0f2342] dark:text-[#f0ecdd]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#495b7d]/25 pb-5 md:flex-row md:items-end dark:border-[#8ba3c5]/25">
          <div>
            <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">02</span>
            <h2 className="mt-0.5 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">M</span>obile &amp;{' '}
              <span className="editorial-ini">I</span>oT Showcase
            </h2>
          </div>

          <a
            href={APK_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noreferrer"
            className="tactile-pill inline-flex items-center gap-2 self-start rounded-full bg-[#faf8f2] px-4 py-2 text-xs font-bold text-[#02122f] md:self-auto dark:bg-[#23354d] dark:text-[#f0ecdd]"
          >
            <FolderDown className="h-3.5 w-3.5" />
            <span>
              {lang === 'id' ? 'Unduh 6 APK (Google Drive)' : 'Download 6 APKs (Google Drive)'}
            </span>
          </a>
        </div>

        {/* Clean 3D Depth-of-Field Deck (inspired by Zenitha's Poster Deck, plus interactive click) */}
        <div className="relative mx-auto flex h-[380px] max-w-4xl items-center justify-center sm:h-[420px]">
          {deckItems.map((item, idx) => {
            const total = deckItems.length;
            let offset = idx - active;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;
            const abs = Math.abs(offset);
            const visible = abs <= 2;

            const translateX = offset * 185;
            const scale = abs === 0 ? 1 : abs === 1 ? 0.8 : 0.65;
            const translateY = abs === 0 ? -14 : abs === 1 ? 12 : 24;
            const blur = abs === 0 ? 0 : abs === 1 ? 2.5 : 5.5;
            const opacity = abs === 0 ? 1 : abs === 1 ? 0.72 : 0.32;
            const zIndex = 30 - abs * 10;
            const src = item.visuals[0]?.src;

            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => setActive(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateY(${translateY}px) scale(${scale})`,
                  filter: `blur(${blur}px)`,
                  opacity: visible ? opacity : 0,
                  zIndex,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className={`absolute w-[240px] cursor-pointer overflow-hidden rounded-2xl border-2 bg-white text-left transition-all duration-500 sm:w-[270px] dark:bg-[#0d1d38] ${
                  abs === 0
                    ? 'border-[#02122f] shadow-[0_24px_45px_rgba(2,18,47,0.25)] dark:border-[#f0ecdd]'
                    : 'border-[#8ba3c5]/60'
                }`}
              >
                <div className="aspect-[3/3.6] w-full overflow-hidden bg-[#faf8f2] dark:bg-[#02122f]">
                  {src && (
                    <img
                      src={src}
                      alt={item.name}
                      className="h-full w-full object-contain p-2"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Centered Caption & Controls */}
        <div className="mx-auto mt-4 max-w-xl text-center">
          <h3 className="font-display text-xl font-bold text-[#02122f] dark:text-[#f0ecdd]">
            {current.name}
          </h3>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#495b7d] dark:text-[#8ba3c5]">
            {t(current.groupLabel)} · {current.period}
          </p>
          <p className="mt-2 text-sm text-[#23354d] dark:text-[#d4deec]">{t(current.tagline)}</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to={`/projects/${current.slug}`}
              className="tactile-pill inline-flex items-center gap-1.5 rounded-full bg-[#f0ecdd] px-4 py-1.5 text-xs font-bold text-[#02122f] dark:bg-[#f0ecdd] dark:text-[#02122f]"
            >
              <span>{lang === 'id' ? 'Lihat studi kasus' : 'View case study'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            {current.repoUrl && (
              <a
                href={current.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#495b7d]/50 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#02122f] hover:border-[#02122f] dark:bg-[#23354d] dark:text-[#f0ecdd]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}

            {current.apkDriveLabel && (
              <a
                href={APK_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#495b7d]/50 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#02122f] hover:border-[#02122f] dark:bg-[#23354d] dark:text-[#f0ecdd]"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>APK</span>
              </a>
            )}
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + deckItems.length) % deckItems.length)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#495b7d]/50 text-[#02122f] hover:bg-[#02122f] hover:text-[#f0ecdd] dark:text-[#f0ecdd]"
              aria-label="Previous"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {deckItems.map((d, i) => (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    i === active
                      ? 'w-6 bg-[#02122f] dark:bg-[#f0ecdd]'
                      : 'w-2 bg-[#8ba3c5] hover:bg-[#495b7d]'
                  }`}
                  aria-label={d.name}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % deckItems.length)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#495b7d]/50 text-[#02122f] hover:bg-[#02122f] hover:text-[#f0ecdd] dark:text-[#f0ecdd]"
              aria-label="Next"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
