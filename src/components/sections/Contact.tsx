import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';
import { DottedGlobe } from '../effects/DottedGlobe';

interface ContactProps {
  lang: Language;
}

export function Contact({ lang }: ContactProps) {
  const t = TRANSLATIONS[lang].contact;
  const [formOpen, setFormOpen] = useState(true);
  const [topic, setTopic] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(false);
  };

  const selectedTopicText = t.topics[topic] ?? t.topics[0];
  const mailtoSummary = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[GP DIGITAL] ${selectedTopicText} - ${lastName} ${firstName}`,
  )}&body=${encodeURIComponent(
    `Họ tên: ${lastName} ${firstName}\nEmail: ${email}\nSĐT: ${phone}\nChủ đề: ${selectedTopicText}\n\n${message}`,
  )}`;

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-20 min-h-[92vh] w-full overflow-hidden bg-[#040817] py-20 sm:py-28 border-t border-white/[0.06]"
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full blur-[120px] opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(14,165,233,0.4) 0%, rgba(168,85,247,0.22) 50%, transparent 75%)',
        }}
      />

      {/* Interactive 3D Dotted Globe Backdrop */}
      <div className="pointer-events-auto hidden lg:block absolute right-[-8%] top-1/2 -translate-y-1/2 w-[56%] h-[680px] opacity-90">
        <DottedGlobe />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-cyan-300 mb-3">
            <span className="h-px w-8 bg-cyan-400/60" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
            {t.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300/90 leading-relaxed">{t.subtitle}</p>
        </div>

        {/* Contact Card */}
        <div className="mt-10 max-w-2xl rounded-2xl border border-white/[0.1] bg-[#080D22]/85 p-5 sm:p-7 backdrop-blur-2xl shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]">
          {/* Quick Direct Channels */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={PROFILE.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 hover:border-cyan-400/45 hover:bg-cyan-400/[0.06] transition-all"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300 group-hover:scale-105 transition-transform">
                <Phone className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  {t.phoneLabel}
                </div>
                <div className="text-sm font-semibold text-white truncate">
                  {PROFILE.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={PROFILE.emailHref}
              className="group flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 hover:border-amber-400/45 hover:bg-amber-400/[0.06] transition-all"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-gold-accent group-hover:scale-105 transition-transform">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  {t.emailLabel}
                </div>
                <div className="text-sm font-semibold text-white truncate">{PROFILE.email}</div>
              </div>
            </a>
          </div>

          {/* Expandable Form Header */}
          <button
            type="button"
            onClick={() => setFormOpen((prev) => !prev)}
            className="mt-5 flex w-full items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-100 hover:bg-white/[0.06] transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-cyan-300" />
              {formOpen ? t.formToggleClose : t.formToggleOpen}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                formOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {formOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                {submitted ? (
                  <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-400/[0.08] p-6 text-center">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400 mb-3" />
                    <h3 className="font-display text-lg font-bold text-white">{t.successTitle}</h3>
                    <p className="mt-1.5 text-sm text-slate-300">{t.successDesc}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={mailtoSummary}
                        className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-300 transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Mở Email gửi ngay</span>
                      </a>
                      <a
                        href={PROFILE.zalo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.15] bg-white/[0.05] px-5 py-2 text-xs font-medium text-white hover:bg-white/[0.1] transition-colors"
                      >
                        <span>Chat Zalo ngay</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="text-xs text-slate-400 underline hover:text-white"
                      >
                        {t.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder={t.lastName}
                        className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                      />
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder={t.firstName}
                        className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                      />
                    </div>

                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-2">
                        {t.topicLabel}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {t.topics.map((label, idx) => {
                          const active = idx === topic;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setTopic(idx)}
                              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                                active
                                  ? 'border-cyan-400/70 bg-cyan-400/15 text-cyan-200 shadow-[0_0_14px_rgba(0,240,255,0.18)]'
                                  : 'border-white/[0.1] bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-200'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-1 focus:ring-cyan-400/40"
                    />

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(0,240,255,0.3)] hover:shadow-[0_0_36px_rgba(0,240,255,0.55)] transition-all"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t.submitBtn}</span>
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Globe */}
        <div className="mt-10 h-[340px] w-full lg:hidden">
          <DottedGlobe />
        </div>
      </div>
    </section>
  );
}
