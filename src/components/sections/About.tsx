import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROFILE, STATS, TECH_STACK } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';
import { AnimatedCounter } from '../ui/AnimatedCounter';

interface AboutProps {
  lang: Language;
}

export function About({ lang }: AboutProps) {
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-20 overflow-hidden bg-[#090E24] py-20 sm:py-28 border-t border-white/[0.06]"
    >
      {/* Subtle 5-column vertical curtain accent lines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-5 opacity-25">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="border-r border-white/[0.05] h-full" />
        ))}
      </div>

      {/* Giant Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 top-10 font-display text-[clamp(4rem,13vw,11rem)] font-bold tracking-[0.1em] text-stroke-subtle opacity-60"
      >
        GP DIGITAL
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyan-300 mb-3">
            <span className="h-px w-8 bg-cyan-400/60" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            {t.heading}
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300">{t.summary}</p>
        </motion.div>

        {/* Stat Cards Grid: 1+, 3+, 5+ */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05] hover:-translate-y-1"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/10 blur-2xl transition-opacity duration-300 opacity-0 group-hover:opacity-100"
              />
              <div className="font-display text-4xl sm:text-5xl font-bold text-cyan-gradient">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-400">
                {stat.label[lang]}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Core Tech Stack + Status CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0a1128]/70 p-6 sm:p-8 backdrop-blur-xl"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-slate-300">
                  {t.stackTitle}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {t.availableBadge}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.09] bg-white/[0.04] px-3.5 py-1.5 font-mono-tech text-xs text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-cyan-200 hover:bg-cyan-400/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-start lg:items-end gap-2">
              <span className="text-xs font-mono-tech text-slate-500">{PROFILE.email}</span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-200 hover:bg-cyan-400 hover:text-slate-950 transition-all"
              >
                <span>{t.ctaWork}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
