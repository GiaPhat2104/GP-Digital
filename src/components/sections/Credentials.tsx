import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { CREDENTIAL_GROUPS, EXPERIENCES } from '../../data/credentials';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';

interface CredentialsProps {
  lang: Language;
}

const ICONS = [Code2, Cpu, ShieldCheck, Layers];

export function Credentials({ lang }: CredentialsProps) {
  const t = TRANSLATIONS[lang].credentials;

  return (
    <section
      id="credentials"
      className="relative z-10 scroll-mt-20 bg-[#080D22] py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Capabilities Grid */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyan-300 mb-3">
            <span className="h-px w-8 bg-cyan-400/60" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {t.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CREDENTIAL_GROUPS.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.05] to-transparent p-6 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-1 flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1]"
                    style={{ backgroundColor: `${group.accent}18`, color: group.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-500">{group.year}</span>
                </div>

                <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  {group.provider}
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white leading-snug">
                  {group.title[lang]}
                </h3>

                <ul className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-slate-300 flex-1">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: group.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 font-mono-tech text-[11px] text-slate-500">
                  0{group.count} {t.itemsLabel}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Experience Timeline (Partners Strip deliberately omitted per user request) */}
        <div className="mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-gold-accent mb-3">
                <span className="h-px w-8 bg-amber-400/60" />
                <span>{t.timelineEyebrow}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {t.timelineHeading}
              </h2>
            </div>
            <span className="font-mono-tech text-sm text-cyan-300/80">0{EXPERIENCES.length}</span>
          </div>

          <div className="relative max-w-5xl pl-8 sm:pl-10 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-cyan-400/25 before:to-transparent">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative rounded-2xl border border-white/[0.08] bg-[#0a1128]/60 p-6 backdrop-blur-md hover:border-cyan-400/35 transition-colors"
              >
                {/* Glowing timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.15rem] sm:-left-[2.65rem] top-7 h-4 w-4 rounded-full border-2 border-[#00f0ff] bg-[#080D22] shadow-[0_0_12px_rgba(0,240,255,0.65)]"
                />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {exp.role[lang]}
                    </h3>
                    <div className="mt-0.5 text-sm font-medium text-gold-accent">{exp.org}</div>
                  </div>
                  <span className="inline-flex self-start rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono-tech text-xs text-cyan-200">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{exp.description[lang]}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
