import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { masteredTools, type ToolBadge } from '../../data/tools';
import { skillCategories } from '../../data/skills';
import { uiStrings } from '../../data/uiStrings';
import { ToolLogoSvg } from '../myth/ToolLogoSvg';

export const ToolsCoreSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.22 });
  const [opened, setOpened] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);
  const [selectedTool, setSelectedTool] = useState<ToolBadge>(masteredTools[0]);

  useEffect(() => {
    if (inView) {
      const id = window.setTimeout(() => setOpened(true), 180);
      return () => window.clearTimeout(id);
    }
  }, [inView]);

  // Split 24 tools into 3 graceful fanned rows rising above the Myth Tech Vault (just like Zenitha's iconic open envelope arc!)
  const topArc = masteredTools.slice(0, 8);
  const midArc = masteredTools.slice(8, 16);
  const lowArc = masteredTools.slice(16, 24);

  const renderBadge = (tool: ToolBadge, idx: number, rowOffset: number) => {
    const active = selectedTool.id === tool.id;
    return (
      <motion.button
        key={tool.id}
        type="button"
        onMouseEnter={() => setSelectedTool(tool)}
        onClick={() => setSelectedTool(tool)}
        initial={{ opacity: 0, y: 70, scale: 0.5 }}
        animate={
          opened
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 70, scale: 0.5 }
        }
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 18,
          delay: rowOffset + idx * 0.035,
        }}
        className="group flex cursor-pointer flex-col items-center gap-1.5 focus:outline-none"
      >
        <span
          className={`flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white shadow-[0_8px_18px_rgba(2,18,47,0.12)] transition-all duration-200 group-hover:-translate-y-1.5 sm:h-16 sm:w-16 ${
            active
              ? 'scale-110 border-[#02122f] ring-4 ring-[#8ba3c5]/50 dark:border-[#f0ecdd]'
              : 'border-[#8ba3c5]/50 hover:border-[#02122f]'
          }`}
        >
          <ToolLogoSvg iconKey={tool.iconKey} color={tool.color} className="h-7 w-7 sm:h-8 sm:w-8" />
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors ${
            active
              ? 'bg-[#02122f] text-[#f0ecdd] dark:bg-[#f0ecdd] dark:text-[#02122f]'
              : 'text-[#23354d] dark:text-[#d4deec]'
          }`}
        >
          {tool.name}
        </span>
      </motion.button>
    );
  };

  return (
    <section
      id="tools"
      ref={sectionRef}
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#e9eef6] via-[#f0ecdd] to-[#e9eef6] py-24 text-[#02122f] sm:py-28 dark:from-[#0f2342] dark:via-[#081933] dark:to-[#02122f] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Clean Editorial Heading */}
        <div className="text-center">
          <h2 className="font-display text-4xl font-bold text-[#02122f] sm:text-5xl dark:text-[#f0ecdd]">
            <span className="editorial-ini">T</span>ools{' '}
            <span className="editorial-ini">y</span>ang Dikuasai
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#495b7d] dark:text-[#8ba3c5]">
            {lang === 'id'
              ? 'Arahkan kursor atau klik logo untuk melihat proyek nyata tempat tool tersebut digunakan.'
              : 'Hover or click any tool emblem to view the real projects where it was applied.'}
          </p>
        </div>

        {/* Interactive Fanned Logo Stage + Sleek Myth Tech Vault Envelope */}
        <div className="relative mt-12 flex flex-col items-center">
          {/* 3 Gentle Sweeping Rows of Crisp Official Tool Logos */}
          <div className="relative z-20 flex w-full flex-col items-center gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {topArc.map((tool, i) => renderBadge(tool, i, 0.05))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {midArc.map((tool, i) => renderBadge(tool, i, 0.16))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {lowArc.map((tool, i) => renderBadge(tool, i, 0.28))}
            </div>
          </div>

          {/* Sleek Angled Oxford/Frost Tech Vault Base (subtle Myth crescent seal) */}
          <motion.button
            type="button"
            onClick={() => setOpened((v) => !v)}
            initial={{ rotate: -4, y: 12 }}
            whileHover={{ rotate: -2, scale: 1.01 }}
            className="relative z-10 mt-5 flex h-32 w-full max-w-md cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-[#02122f] bg-gradient-to-br from-[#23354d] via-[#132540] to-[#02122f] px-6 text-[#f0ecdd] shadow-[0_20px_40px_rgba(2,18,47,0.22)] sm:h-36 dark:border-[#8ba3c5]/60"
            title={lang === 'id' ? 'Klik untuk membuka/melipat arsip tools' : 'Click to toggle tool fan'}
          >
            {/* Subtle top chevron flap line */}
            <svg
              viewBox="0 0 440 70"
              className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-55"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 0 0 L 220 56 L 440 0" stroke="#8BA3C5" strokeWidth="1.5" />
              <path d="M 192 48 L 220 62 L 248 48" stroke="#F0ECDD" strokeWidth="2" />
            </svg>
            <div className="mt-4 font-display text-lg font-semibold tracking-tight text-[#f0ecdd]">
              <span className="editorial-ini editorial-ini-light">S</span>kills &amp;{' '}
              <span className="editorial-ini editorial-ini-light">T</span>ools
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-[#8ba3c5]">
              {opened
                ? lang === 'id'
                  ? '24 Tools · Klik untuk tutup/buka'
                  : '24 Tools · Click to toggle'
                : lang === 'id'
                  ? 'Klik untuk membuka tools'
                  : 'Click to open tools'}
            </div>
          </motion.button>

          {/* Whisper-Clean Live Readout Ribbon for Selected Tool */}
          <div className="mt-8 w-full max-w-2xl rounded-2xl border-2 border-[#02122f] bg-[#faf8f2] px-5 py-4 text-center shadow-[5px_5px_0_#495b7d] dark:border-[#8ba3c5]/50 dark:bg-[#0d1d38] dark:shadow-[5px_5px_0_#02122f]">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <ToolLogoSvg
                iconKey={selectedTool.iconKey}
                color={selectedTool.color}
                className="h-5 w-5"
              />
              <span className="font-display text-lg font-bold text-[#02122f] dark:text-[#f0ecdd]">
                {selectedTool.name}
              </span>
              <span className="text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                · {t(selectedTool.category)}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  selectedTool.status === 'proven'
                    ? 'bg-[#23354d] text-[#f0ecdd] dark:bg-[#8ba3c5]/25 dark:text-[#f0ecdd]'
                    : 'bg-[#8ba3c5]/30 text-[#23354d] dark:bg-[#23354d] dark:text-[#8ba3c5]'
                }`}
              >
                {selectedTool.status === 'proven' ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <Sparkles className="h-3 w-3" />
                )}
                {selectedTool.status === 'proven'
                  ? t(uiStrings.badgeProven)
                  : t(uiStrings.badgeLearning)}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
              {selectedTool.projects.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-[#495b7d]/30 bg-[#f0ecdd] px-2.5 py-0.5 text-xs text-[#23354d] dark:border-[#8ba3c5]/25 dark:bg-[#23354d] dark:text-[#f0ecdd]"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>

          {/* Subtle Toggle for Full 10-Category Breakdown */}
          <button
            type="button"
            onClick={() => setShowMatrix((v) => !v)}
            className="mt-6 cursor-pointer text-xs font-semibold text-[#495b7d] underline underline-offset-4 hover:text-[#02122f] dark:text-[#8ba3c5] dark:hover:text-[#f0ecdd]"
          >
            {showMatrix
              ? lang === 'id'
                ? 'Sembunyikan rincian 10 kategori'
                : 'Hide 10-category breakdown'
              : lang === 'id'
                ? 'Lihat rincian lengkap 10 kategori keahlian'
                : 'View full 10-category skill breakdown'}
          </button>

          {showMatrix && (
            <div className="mt-6 grid w-full gap-4 text-left md:grid-cols-2">
              {skillCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="tactile-card rounded-2xl bg-[#faf8f2] p-5 dark:bg-[#0d1d38]"
                >
                  <h3 className="font-display text-base font-bold text-[#02122f] dark:text-[#f0ecdd]">
                    {t(cat.title)}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {cat.skills.map((sk) => (
                      <li
                        key={sk.name}
                        className="flex items-center justify-between gap-2 border-b border-[#495b7d]/15 pb-1.5 text-xs last:border-0 last:pb-0"
                      >
                        <div>
                          <div className="font-semibold text-[#02122f] dark:text-[#f0ecdd]">
                            {sk.name}
                          </div>
                          {sk.context && (
                            <div className="text-[11px] text-[#495b7d] dark:text-[#8ba3c5]">
                              {t(sk.context)}
                            </div>
                          )}
                        </div>
                        <span className="shrink-0 rounded-full bg-[#f0ecdd] px-2 py-0.5 text-[10px] font-semibold text-[#23354d] dark:bg-[#23354d] dark:text-[#f0ecdd]">
                          {sk.status === 'proven'
                            ? t(uiStrings.badgeProven)
                            : t(uiStrings.badgeLearning)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
