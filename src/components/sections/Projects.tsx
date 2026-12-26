import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language, ProjectItem } from '../../types/portfolio';

interface ProjectsProps {
  lang: Language;
}

function ProjectMockup({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#050a18] p-4 flex flex-col justify-between"
      style={{
        backgroundImage: `radial-gradient(circle at 85% 20%, ${project.accent}22 0%, transparent 55%), linear-gradient(145deg, rgba(15,23,42,0.9), rgba(3,7,18,0.98))`,
      }}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <span className="font-mono-tech text-[10px] text-slate-500">gp-digital.app</span>
      </div>

      {/* Stylized App UI Preview */}
      {project.previewType === 'ai-chat' && (
        <div className="space-y-2.5 my-auto pt-2">
          <div className="ml-auto w-2/3 rounded-xl rounded-br-sm border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] text-slate-300">
            Tư vấn giải pháp web & AI cho thương hiệu?
          </div>
          <div className="mr-auto flex items-start gap-2 w-4/5">
            <span
              className="mt-0.5 h-5 w-5 rounded-full shrink-0 border border-cyan-400/40"
              style={{ backgroundColor: `${project.accent}33` }}
            />
            <div className="rounded-xl rounded-bl-sm border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-2 text-[10px] text-cyan-100 leading-relaxed">
              GP DIGITAL thiết kế Full Stack + Chatbot tự động 24/7, phản hồi nhanh &lt; 250ms.
            </div>
          </div>
        </div>
      )}

      {project.previewType === 'ecommerce' && (
        <div className="grid grid-cols-3 gap-2 my-auto pt-3">
          {[68, 92, 76].map((h, i) => (
            <div key={i} className="rounded-lg border border-white/[0.08] bg-white/[0.04] p-2 space-y-2">
              <div
                className="h-10 rounded-md"
                style={{
                  background: `linear-gradient(135deg, ${project.accent}44, rgba(15,23,42,0.5))`,
                }}
              />
              <div className="h-1.5 w-3/4 rounded bg-white/25" />
              <div className="h-1.5 rounded bg-amber-300/45" style={{ width: `${h}%` }} />
            </div>
          ))}
        </div>
      )}

      {project.previewType === 'analytics' && (
        <div className="flex items-end gap-2 h-24 px-1 pt-4 my-auto">
          {[42, 68, 55, 84, 72, 95, 88].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end h-full">
              <div
                className="w-full rounded-t-md transition-transform duration-500 group-hover:scale-y-105 origin-bottom"
                style={{
                  height: `${val}%`,
                  background: `linear-gradient(180deg, ${project.accent}cc 0%, ${project.accent}22 100%)`,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {project.previewType === 'landing' && (
        <div className="my-auto pt-2 flex flex-col items-center justify-center text-center space-y-2">
          <div className="font-display text-lg font-bold tracking-[0.14em] text-gold-gradient">
            GP DIGITAL
          </div>
          <div className="h-1.5 w-2/3 rounded-full bg-gradient-to-r from-cyan-400/70 via-purple-400/70 to-amber-400/70" />
          <div className="flex gap-2 pt-1">
            <span className="h-4 w-14 rounded-full bg-cyan-400/30 border border-cyan-400/50" />
            <span className="h-4 w-14 rounded-full bg-white/10 border border-white/15" />
          </div>
        </div>
      )}

      {/* Metric bar */}
      <div className="flex items-end justify-between border-t border-white/[0.06] pt-2.5">
        <span className="font-display text-lg font-bold" style={{ color: project.accent }}>
          {project.metricValue}
        </span>
        <span className="font-mono-tech text-[10px] text-slate-400">{project.year}</span>
      </div>
    </div>
  );
}

export function Projects({ lang }: ProjectsProps) {
  const t = TRANSLATIONS[lang].projects;
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 bg-[#050814] py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyan-300 mb-3">
              <span className="h-px w-8 bg-cyan-400/60" />
              <span>{t.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {t.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400">{t.subheading}</p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-1.5 font-mono-tech text-xs text-slate-300 self-start">
            <span className="text-cyan-300 font-semibold">0{PROJECTS.length}</span>
            <span className="text-slate-500">SHOWCASE</span>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group text-left rounded-2xl border border-white/[0.08] bg-[#0a1128]/75 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-[#0d1633]/85 hover:-translate-y-1 flex flex-col"
            >
              <ProjectMockup project={project} />

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-cyan-300">
                      {project.category[lang]}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[10px] text-slate-400">
                      {project.isTemplate ? t.templateBadge : t.caseStudyBadge}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>
                </div>

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Open live ${project.title}`}
                    title={`Mở ${project.demoUrl}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-400/50 bg-cyan-400/15 text-cyan-200 transition-all duration-300 hover:bg-cyan-400 hover:text-slate-950"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-all duration-300 group-hover:border-cyan-400/60 group-hover:bg-cyan-400 group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                )}
              </div>

              <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                {project.shortDesc[lang]}
              </p>

              <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono-tech text-[11px] text-slate-500">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 hover:bg-emerald-400/20 transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVE</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ) : (
                    project.metricLabel[lang]
                  )}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#080D22] p-6 sm:p-8 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={t.close}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-300 hover:bg-white/[0.1] hover:text-white transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                {selected.category[lang]}
              </span>
              <h3 className="mt-2 pr-10 font-display text-2xl sm:text-3xl font-bold text-white">
                {selected.title}
              </h3>

              <div className="mt-5">
                <ProjectMockup project={selected} />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    {t.roleLabel}
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-100">{selected.role[lang]}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    {t.yearLabel}
                  </div>
                  <div className="mt-1 text-sm font-medium text-slate-100">{selected.year}</div>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
                {selected.fullDesc[lang]}
              </p>

              <div className="mt-6">
                <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-400 mb-3">
                  {t.highlightsTitle}
                </h4>
                <ul className="space-y-2.5">
                  {selected.highlights[lang].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-cyan-300">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono-tech text-xs text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                {selected.demoUrl ? (
                  <a
                    href={selected.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Open Live App' : lang === 'ja' ? 'ライブを開く' : 'Mở bản Live'}</span>
                  </a>
                ) : (
                  <span />
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-white/[0.1] px-4 py-2.5 text-sm text-slate-300 hover:bg-white/[0.05] transition-colors"
                  >
                    {t.close}
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-colors"
                  >
                    <span>{t.discussProject}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
