import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { profile } from '../../data/profile';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-[#f0ecdd] via-[#f5f2e6] to-[#e9eef6] py-24 text-[#02122f] sm:py-32 dark:from-[#02122f] dark:via-[#081933] dark:to-[#0f2342] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="grid items-center gap-12 md:grid-cols-12">
          {/* Left Editorial Profile (Revisi #4: Clean bio & credential line only, zero pill/box clutter!) */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-7"
          >
            <h2 className="font-display text-4xl font-bold text-[#02122f] sm:text-5xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">R</span>iftian{' '}
              <span className="editorial-ini">D</span>imas Adriano
            </h2>
            <p className="mt-2 font-mono text-xs tracking-wider text-[#495b7d] dark:text-[#8ba3c5]">
              {t(profile.headline)} · {profile.location}
            </p>

            <div className="mt-7 space-y-4 text-[15px] leading-[1.8] text-[#23354d] sm:text-base dark:text-[#d4deec]">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{t(para)}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-[#495b7d]/25 pt-5 text-sm dark:border-[#8ba3c5]/25">
              <div className="font-semibold text-[#02122f] dark:text-[#f0ecdd]">
                {t(profile.education.degree)} · {profile.education.institution}
              </div>
              <div className="mt-0.5 text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                {t(profile.education.period)} · IPK {profile.education.gpa} ·{' '}
                {lang === 'id' ? 'Lulus 7 Semester' : '7 Semesters'}
              </div>
            </div>
          </motion.div>

          {/* Right Oval Portrait Framed with Refined Metallic Frost-Steel Myth Filigree */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75 }}
            className="flex justify-center md:col-span-5"
          >
            <div className="relative flex items-center justify-center p-5">
              {/* Delicate Kamen Rider Myth metallic crescent filigree ring */}
              <svg
                viewBox="0 0 340 420"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="170"
                  cy="210"
                  rx="148"
                  ry="188"
                  stroke="#495B7D"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 74 52 A 148 188 0 0 1 266 52"
                  stroke="#23354D"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="dark:stroke-[#F0ECDD]"
                />
                <path
                  d="M 278 355 A 148 188 0 0 1 62 355"
                  stroke="#8BA3C5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Subtle Myth V-crest finial at top */}
                <path
                  d="M 150 18 L 170 34 L 190 18"
                  stroke="#495B7D"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="dark:stroke-[#F0ECDD]"
                />
                <circle cx="74" cy="52" r="3.5" fill="#8BA3C5" />
                <circle cx="266" cy="52" r="3.5" fill="#495B7D" />
              </svg>

              <div className="relative z-10 h-80 w-60 overflow-hidden rounded-[50%] border-[3px] border-[#02122f] bg-[#23354d] shadow-[0_18px_38px_rgba(2,18,47,0.22)] sm:h-[340px] sm:w-[258px] dark:border-[#8ba3c5]">
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
