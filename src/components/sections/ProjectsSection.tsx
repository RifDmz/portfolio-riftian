import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  FolderDown,
  Github,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { projects, type ProjectGroup, type ProjectItem } from '../../data/projects';
import { uiStrings } from '../../data/uiStrings';
import { ArchitectureDiagram } from '../projects/ArchitectureDiagram';
import { MockupShowcase } from '../projects/MockupShowcase';
import { APK_DRIVE_FOLDER_URL } from './ShowcaseDeckSection';

const ProjectCardThumb: React.FC<{ proj: ProjectItem }> = ({ proj }) => {
  const withSrc = proj.visuals.filter((v) => Boolean(v.src));
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (withSrc.length <= 1) return;
    const id = window.setInterval(() => setIdx((p) => (p + 1) % withSrc.length), 3600);
    return () => window.clearInterval(id);
  }, [withSrc.length]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#495b7d]/30 bg-[#f0ecdd] dark:bg-[#02122f]">
      {withSrc.length > 0 ? (
        withSrc.map((v, i) => (
          <img
            key={v.src}
            src={v.src}
            alt={proj.name}
            loading="lazy"
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
              i === idx ? 'opacity-100' : 'opacity-0'
            } ${v.aspect === 'mobile' ? 'object-contain p-1.5' : 'object-cover object-top'}`}
          />
        ))
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#23354d] p-4 text-center text-[#f0ecdd]">
          <div className="font-display text-lg font-bold">{proj.name}</div>
          <div className="mt-1 text-xs text-[#8ba3c5]">{proj.period}</div>
        </div>
      )}
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<'all' | ProjectGroup>('all');
  const [modalProj, setModalProj] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (modalProj) {
      if (!dlg.open) dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else {
      if (dlg.open) dlg.close();
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [modalProj]);

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((p) => p.group === filter);

  const tabs: { id: 'all' | ProjectGroup; label: string }[] = [
    { id: 'all', label: lang === 'id' ? `Semua (${projects.length})` : `All (${projects.length})` },
    { id: 'rspc-burn', label: 'RSPC-BURN (3)' },
    { id: 'enterprise', label: 'EMR / SIMRS' },
    { id: 'mobile', label: 'Flutter Mobile (4)' },
    { id: 'iot', label: 'IoT & Riset (2)' },
    { id: 'product-vendor', label: lang === 'id' ? 'Produk & Vendor (5)' : 'Product & Vendor (5)' },
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#f0ecdd] py-20 text-[#02122f] sm:py-24 dark:bg-[#06152e] dark:text-[#f0ecdd]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Clean Editorial Section Divider (Zenitha style) */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#495b7d]/25 pb-5 sm:flex-row sm:items-end dark:border-[#8ba3c5]/25">
          <div>
            <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">03</span>
            <h2 className="mt-0.5 font-display text-3xl font-bold text-[#02122f] sm:text-4xl dark:text-[#f0ecdd]">
              <span className="editorial-ini">P</span>roject &amp;{' '}
              <span className="editorial-ini">K</span>arya
            </h2>
          </div>
          <span className="font-mono text-xs text-[#495b7d] dark:text-[#8ba3c5]">
            2024 – 2026 · {projects.length} {lang === 'id' ? 'proyek' : 'projects'}
          </span>
        </div>

        {/* Minimal Filter Pills */}
        <div className="mb-9 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-full border-2 px-3.5 py-1 text-xs font-semibold transition-all ${
                filter === tab.id
                  ? 'border-[#02122f] bg-[#02122f] text-[#f0ecdd] dark:border-[#f0ecdd] dark:bg-[#f0ecdd] dark:text-[#02122f]'
                  : 'border-[#495b7d]/45 bg-[#faf8f2] text-[#23354d] hover:border-[#02122f] dark:border-[#8ba3c5]/35 dark:bg-[#0d1d38] dark:text-[#d4deec]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Crisp Tactile 3-Column Project Grid (Zenitha card structure, Moonlight/Oxford palette!) */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((proj) => (
            <article
              key={proj.slug}
              className="tactile-card flex flex-col justify-between rounded-2xl bg-[#faf8f2] p-4 dark:bg-[#0d1d38]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setModalProj(proj)}
                  className="block w-full cursor-pointer text-left"
                >
                  <ProjectCardThumb proj={proj} />
                </button>

                {/* Tech Stack Pills */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {proj.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#495b7d]/45 bg-[#e9eef6] px-2.5 py-0.5 text-[11px] font-medium text-[#23354d] dark:border-[#8ba3c5]/35 dark:bg-[#23354d] dark:text-[#f0ecdd]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="mt-3 font-display text-xl font-bold text-[#02122f] dark:text-[#f0ecdd]">
                  {proj.name}
                </h3>

                {/* Role / Category Meta Pill */}
                <div className="mt-1.5 inline-block rounded-full border border-[#495b7d]/40 bg-[#f0ecdd] px-3 py-0.5 text-[11px] font-medium text-[#23354d] dark:border-[#8ba3c5]/35 dark:bg-[#172840] dark:text-[#c5d4e8]">
                  {t(proj.groupLabel)} · {proj.period}
                </div>

                {/* Excerpt */}
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#23354d] dark:text-[#c5d4e8]">
                  {t(proj.tagline)}
                </p>
              </div>

              {/* Clean Single Tactile CTA */}
              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={() => setModalProj(proj)}
                  className="tactile-pill cursor-pointer rounded-full bg-[#f0ecdd] px-4 py-1.5 text-xs font-bold text-[#02122f] hover:bg-[#e9eef6] dark:bg-[#23354d] dark:text-[#f0ecdd]"
                >
                  {lang === 'id' ? 'Lihat selengkapnya' : 'Read more'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native Tactile <dialog> Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setModalProj(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setModalProj(null);
        }}
        className="myth-dialog m-auto max-h-[88vh] w-[min(92vw,840px)] overflow-visible rounded-2xl border-[3px] border-[#02122f] bg-[#faf8f2] p-0 text-[#02122f] shadow-[9px_10px_0_#23354d] dark:border-[#8ba3c5] dark:bg-[#0b1b34] dark:text-[#f0ecdd]"
      >
        {modalProj && (
          <div className="relative max-h-[88vh] overflow-y-auto p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setModalProj(null)}
              className="sticky float-right top-0 z-20 -mr-2 -mt-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#02122f] bg-[#02122f] text-[#f0ecdd] transition-transform hover:scale-105 dark:border-[#f0ecdd]"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-8">
              <div className="text-xs font-semibold text-[#495b7d] dark:text-[#8ba3c5]">
                {t(modalProj.groupLabel)} · {modalProj.period} · {modalProj.clientOrOrg}
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
                {t(modalProj.shortTitle)}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#495b7d] dark:text-[#8ba3c5]">
                {t(modalProj.role)}
              </p>
            </div>

            <div className="mt-5">
              {modalProj.visuals[0]?.src ? (
                <div className="overflow-hidden rounded-xl border-2 border-[#02122f] bg-[#f0ecdd] p-1.5 dark:border-[#8ba3c5]/50 dark:bg-[#02122f]">
                  <img
                    src={modalProj.visuals[0].src}
                    alt={modalProj.name}
                    className={`mx-auto rounded-lg ${
                      modalProj.visuals[0].aspect === 'mobile'
                        ? 'max-h-[380px] object-contain'
                        : 'max-h-[400px] w-full object-cover object-top'
                    }`}
                  />
                  <p className="mt-2 px-1 text-xs text-[#495b7d] dark:text-[#8ba3c5]">
                    {t(modalProj.visuals[0].caption)}
                  </p>
                </div>
              ) : (
                <MockupShowcase slug={modalProj.slug} />
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#23354d] dark:text-[#d4deec]">
              {t(modalProj.overview)}
            </p>

            <div className="mt-5">
              <ArchitectureDiagram
                flow={modalProj.architecture.flow}
                summary={t(modalProj.architecture.summary)}
              />
            </div>

            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {modalProj.keyFeatures.map((f, i) => (
                <div
                  key={i}
                  className="flex gap-2 rounded-xl border border-[#495b7d]/25 bg-[#f0ecdd] p-3 text-xs text-[#23354d] dark:bg-[#23354d]/60 dark:text-[#f0ecdd]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#495b7d] dark:text-[#8ba3c5]" />
                  <span>{t(f)}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#495b7d]/20 pt-5">
              <div className="flex flex-wrap gap-2">
                {modalProj.repoUrl && (
                  <a
                    href={modalProj.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="tactile-pill inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#02122f] dark:bg-[#23354d] dark:text-[#f0ecdd]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {modalProj.apkDriveLabel && (
                  <a
                    href={APK_DRIVE_FOLDER_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="tactile-pill inline-flex items-center gap-1.5 rounded-full bg-[#e9eef6] px-3.5 py-1.5 text-xs font-bold text-[#02122f] dark:bg-[#23354d] dark:text-[#f0ecdd]"
                  >
                    <FolderDown className="h-3.5 w-3.5" />
                    <span>APK</span>
                  </a>
                )}
              </div>

              <Link
                to={`/projects/${modalProj.slug}`}
                onClick={() => setModalProj(null)}
                className="tactile-pill inline-flex items-center gap-1.5 rounded-full bg-[#02122f] px-4 py-2 text-xs font-bold text-[#f0ecdd] dark:bg-[#f0ecdd] dark:text-[#02122f]"
              >
                <span>{t(uiStrings.btnCaseStudy)}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
