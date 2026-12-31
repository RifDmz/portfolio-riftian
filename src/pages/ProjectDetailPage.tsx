import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FolderDown,
  Github,
  Lightbulb,
  Lock,
  Target,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectBySlug, projects } from '../data/projects';
import { uiStrings } from '../data/uiStrings';
import { ArchitectureDiagram } from '../components/projects/ArchitectureDiagram';
import { MockupShowcase } from '../components/projects/MockupShowcase';
import { APK_DRIVE_FOLDER_URL } from '../components/sections/ShowcaseDeckSection';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const project = slug ? projectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#02122f] dark:text-[#f0ecdd]">
          {lang === 'id' ? 'Proyek tidak ditemukan' : 'Project not found'}
        </h1>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 font-mono text-sm font-bold text-[#495b7d] hover:underline dark:text-[#38bdf8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t(uiStrings.btnBackHome)}</span>
        </Link>
      </main>
    );
  }

  const getBadgeLabel = (badge: string) => {
    if (badge === 'real-ss') return t(uiStrings.badgeRealSs);
    if (badge === 'dummy-ss') return t(uiStrings.badgeDummySs);
    if (badge === 'hardware') return t(uiStrings.badgeHardware);
    return t(uiStrings.badgeMockup);
  };

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="bg-[#faf8f2] pb-16 pt-24 text-[#02122f] sm:pt-28 dark:bg-[#06152e] dark:text-[#f0ecdd]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#495b7d] hover:text-[#02122f] dark:text-[#38bdf8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t(uiStrings.btnBackHome)}</span>
        </Link>

        <header className="mt-5 border-b-2 border-[#02122f]/15 pb-8 dark:border-[#8ba3c5]/20">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-full bg-[#02122f] px-3 py-0.5 font-semibold text-[#38bdf8]">
              {t(project.groupLabel)}
            </span>
            <span className="text-[#495b7d] dark:text-[#8ba3c5]">{project.period}</span>
            <span className="text-[#8ba3c5]">·</span>
            <span className="font-semibold text-[#23354d] dark:text-[#c5d4e8]">
              {project.clientOrOrg}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
            {t(project.shortTitle)}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#23354d] dark:text-[#c5d4e8]">
            {t(project.tagline)}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#02122f] bg-[#02122f] px-4 py-2 font-mono text-xs font-bold text-[#f0ecdd] shadow-[3px_3px_0_#495b7d] hover:bg-[#23354d] dark:border-[#38bdf8]"
              >
                <Github className="h-4 w-4 text-[#38bdf8]" />
                <span>View Source on GitHub</span>
              </a>
            ) : (
              project.repoStatus && (
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#495b7d]/40 bg-[#f0ecdd] px-3.5 py-2 font-mono text-xs font-semibold text-[#23354d] dark:bg-[#23354d] dark:text-[#c5d4e8]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t(project.repoStatus)}</span>
                </span>
              )
            )}

            {project.apkDriveLabel && (
              <a
                href={APK_DRIVE_FOLDER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#02122f] bg-[#f0ecdd] px-4 py-2 font-mono text-xs font-bold text-[#02122f] shadow-[3px_3px_0_#495b7d] hover:bg-white dark:border-[#8ba3c5] dark:bg-[#23354d] dark:text-[#f0ecdd]"
              >
                <FolderDown className="h-4 w-4 text-[#02122f] dark:text-[#38bdf8]" />
                <span>Download APK ({project.apkDriveLabel})</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#495b7d] bg-white px-4 py-2 font-mono text-xs font-bold text-[#02122f] hover:bg-[#f0ecdd] dark:bg-[#23354d] dark:text-[#f0ecdd]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{lang === 'id' ? 'Buka Tautan Publikasi' : 'Open Publication Link'}</span>
              </a>
            )}
          </div>
        </header>

        <div className="mt-10 space-y-10">
          <section>
            <h2 className="font-display text-xl font-bold">
              1. {lang === 'id' ? 'Ringkasan Proyek (Overview)' : 'Project Overview'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#23354d] sm:text-base dark:text-[#c5d4e8]">
              {t(project.overview)}
            </p>
            {project.metrics && project.metrics.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.metrics.map((m, i) => (
                  <span
                    key={i}
                    className="rounded-lg border border-[#495b7d]/40 bg-[#f0ecdd] px-3 py-1.5 font-mono text-xs font-bold text-[#02122f] dark:bg-[#23354d] dark:text-[#38bdf8]"
                  >
                    {t(m)}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 dark:bg-[#0e203d]">
              <h2 className="font-display text-lg font-bold">
                2. {lang === 'id' ? 'Permasalahan (Problem Statement)' : 'Problem Statement'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#23354d] dark:text-[#c5d4e8]">
                {t(project.problemStatement)}
              </p>
            </div>

            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 dark:bg-[#0e203d]">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Target className="h-4 w-4 text-[#495b7d] dark:text-[#38bdf8]" />
                <span>3. {lang === 'id' ? 'Tujuan (Objectives)' : 'Objectives'}</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                {project.objectives.map((o, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#02122f] dark:text-[#38bdf8]" />
                    <span>{t(o)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-12">
            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 md:col-span-7 dark:bg-[#0e203d]">
              <h2 className="font-display text-lg font-bold">
                4. {lang === 'id' ? 'Peran & Tanggung Jawab Saya' : 'My Role & Responsibilities'}
              </h2>
              <p className="mt-1 font-mono text-xs font-semibold text-[#495b7d] dark:text-[#38bdf8]">
                {t(project.role)}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                {project.responsibilities.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#02122f] dark:bg-[#38bdf8]" />
                    <span>{t(r)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 md:col-span-5 dark:bg-[#0e203d]">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Wrench className="h-4 w-4 text-[#495b7d] dark:text-[#38bdf8]" />
                <span>5. Technology Stack</span>
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#495b7d]/40 bg-[#faf8f1] px-3 py-1.5 font-mono text-xs font-semibold text-[#02122f] dark:bg-[#23354d] dark:text-[#f0ecdd]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-bold">
              6. {lang === 'id' ? 'Arsitektur Sistem (System Architecture)' : 'System Architecture'}
            </h2>
            <ArchitectureDiagram
              flow={project.architecture.flow}
              summary={t(project.architecture.summary)}
            />
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-bold">
              7. {lang === 'id' ? 'Fitur Utama (Key Features)' : 'Key Features'}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.keyFeatures.map((feat, i) => (
                <div
                  key={i}
                  className="flex gap-3 rounded-xl border border-[#495b7d]/30 bg-[#f0ecdd] p-4 text-sm text-[#23354d] dark:bg-[#0e203d] dark:text-[#c5d4e8]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#02122f] dark:text-[#38bdf8]" />
                  <span>{t(feat)}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl font-bold">
              8. {lang === 'id' ? 'Screenshot, Perangkat & Demo' : 'Screenshots, Hardware & Demo'}
            </h2>
            <div className="space-y-6">
              {project.visuals.map((v, idx) => (
                <figure key={idx} className="space-y-2.5">
                  <span className="inline-block rounded-full bg-[#02122f] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#38bdf8]">
                    {getBadgeLabel(v.badge)}
                  </span>

                  {v.src ? (
                    <div className="overflow-hidden rounded-2xl border-2 border-[#02122f] bg-[#02122f] p-2 shadow-[6px_6px_0_#495b7d] dark:border-[#8ba3c5]/40">
                      <img
                        src={v.src}
                        alt={t(v.caption)}
                        className={`mx-auto rounded-xl ${
                          v.aspect === 'mobile'
                            ? 'max-h-[540px] object-contain'
                            : v.aspect === 'photo'
                              ? 'max-h-[480px] object-contain'
                              : 'w-full object-cover'
                        }`}
                      />
                    </div>
                  ) : (
                    <MockupShowcase slug={project.slug} />
                  )}

                  <figcaption className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                    {t(v.caption)}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-bold">
              9. {lang === 'id' ? 'Tantangan & Solusi (Challenges & Solutions)' : 'Challenges & Solutions'}
            </h2>
            <div className="space-y-4">
              {project.challengesAndSolutions.map((cs, i) => (
                <div
                  key={i}
                  className="tactile-card grid gap-4 rounded-2xl bg-[#f0ecdd] p-5 md:grid-cols-2 dark:bg-[#0e203d]"
                >
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#495b7d] dark:text-[#8ba3c5]">
                      {lang === 'id' ? 'Tantangan' : 'Challenge'}
                    </div>
                    <p className="mt-1.5 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                      {t(cs.challenge)}
                    </p>
                  </div>
                  <div className="border-t border-[#495b7d]/25 pt-3 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#02122f] dark:text-[#38bdf8]">
                      {lang === 'id' ? 'Solusi' : 'Solution'}
                    </div>
                    <p className="mt-1.5 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                      {t(cs.solution)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2">
            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 dark:bg-[#0e203d]">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <TrendingUp className="h-4 w-4 text-[#02122f] dark:text-[#38bdf8]" />
                <span>10. {lang === 'id' ? 'Dampak Bisnis (Business Impact)' : 'Business Impact'}</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                {project.businessImpact.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#02122f] dark:bg-[#38bdf8]" />
                    <span>{t(b)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tactile-card rounded-2xl bg-[#f0ecdd] p-6 dark:bg-[#0e203d]">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Lightbulb className="h-4 w-4 text-[#02122f] dark:text-[#38bdf8]" />
                <span>11. {lang === 'id' ? 'Pembelajaran (Lessons Learned)' : 'Lessons Learned'}</span>
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#23354d] dark:text-[#c5d4e8]">
                {project.lessonsLearned.map((l, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#02122f] dark:bg-[#38bdf8]" />
                    <span>{t(l)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <div className="flex items-center justify-between border-t-2 border-[#02122f]/15 pt-8 font-mono dark:border-[#8ba3c5]/20">
            <Link
              to="/#projects"
              className="text-xs font-bold text-[#495b7d] hover:text-[#02122f] dark:text-[#8ba3c5]"
            >
              ← {lang === 'id' ? 'Semua Proyek' : 'All Projects'}
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="text-xs font-bold text-[#02122f] hover:underline dark:text-[#38bdf8]"
            >
              {lang === 'id' ? 'Proyek Selanjutnya' : 'Next Project'}: {nextProject.name} →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};
