import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Facebook, Github, Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { HERO_QUOTES, PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';
import { HeroCubeGrid } from '../effects/HeroCubeGrid';

interface HeroProps {
  lang: Language;
  onOpenAi: () => void;
}

export function Hero({ lang, onOpenAi }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;
  const quotes = HERO_QUOTES[lang];
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [typed, setTyped] = useState('');

  useEffect(() => {
    setQuoteIdx(0);
    setTyped('');
  }, [lang]);

  useEffect(() => {
    const fullText = quotes[quoteIdx];
    let i = 0;
    let deleting = false;
    let timeoutId = 0;

    const tick = () => {
      if (!deleting) {
        i += 1;
        setTyped(fullText.slice(0, i));
        if (i >= fullText.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 2200);
          return;
        }
        timeoutId = window.setTimeout(tick, 34);
      } else {
        i -= 2;
        setTyped(fullText.slice(0, Math.max(0, i)));
        if (i <= 0) {
          setQuoteIdx((prev) => (prev + 1) % quotes.length);
          return;
        }
        timeoutId = window.setTimeout(tick, 18);
      }
    };

    timeoutId = window.setTimeout(tick, 350);
    return () => window.clearTimeout(timeoutId);
  }, [quoteIdx, quotes]);

  return (
    <section
      id="hero"
      className="relative min-h-svh w-full flex items-center overflow-hidden bg-[#030712] pt-24 pb-16 lg:pt-20 lg:pb-10"
    >
      {/* Interactive 3D Isometric Grid Background */}
      <HeroCubeGrid />

      {/* Radial Dark Vignette + Ambient Glow Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 22% 45%, rgba(3, 7, 18, 0.9) 0%, rgba(3, 7, 18, 0.55) 45%, rgba(3, 7, 18, 0.88) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-cyan-500/15 blur-[110px] animate-liquid-1"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-amber-500/12 blur-[110px] animate-liquid-2"
      />

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-3.5 py-1.5 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff] animate-pulse" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cyan-200">
                {t.greeting}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              <span className="block">{PROFILE.fullName.toUpperCase()}</span>
              <span className="mt-1 inline-block text-lg sm:text-xl font-mono-tech font-semibold tracking-[0.22em] text-gold-gradient">
                {PROFILE.brandName} · {PROFILE.tagline}
              </span>
            </h1>

            <h2 className="mt-5 font-display text-2xl sm:text-3xl font-semibold leading-snug text-slate-100">
              {t.headlinePrefix}
              <span className="text-cyan-300 drop-shadow-[0_0_18px_rgba(0,240,255,0.35)]">
                {t.headlineHighlight}
              </span>
              {t.headlineSuffix}
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300/90">
              {t.bio}
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(0,240,255,0.38)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] hover:-translate-y-0.5"
              >
                <span>{t.ctaStart}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 border-b border-cyan-400/50 pb-1 text-sm font-medium text-slate-100 hover:text-cyan-300 hover:border-cyan-300 transition-colors"
              >
                <span>{t.ctaProjects}</span>
              </a>

              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-mono-tech uppercase tracking-[0.14em] text-cyan-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                <span>AI Chat</span>
              </button>
            </div>

            {/* Social Quick Icons + Location */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.phoneHref}
                  aria-label="Phone"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  <Phone className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.emailHref}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 hover:bg-cyan-400/10 transition-all"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-slate-400 ml-1">
                <MapPin className="h-3.5 w-3.5 text-gold-accent" />
                {PROFILE.location[lang]}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Speech Bubble + GP DIGITAL Emblem Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-center justify-center relative"
          >
            {/* Typewriter Speech Bubble */}
            <div className="relative mb-6 w-full max-w-md rounded-2xl border border-cyan-400/40 bg-[#080D22]/85 px-5 py-3.5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,240,255,0.12)]">
              <p className="font-mono-tech text-xs sm:text-sm text-cyan-100 min-h-[2.6rem] leading-relaxed">
                “{typed}
                <span className="inline-block ml-0.5 mr-0.5 h-3.5 w-1.5 align-middle bg-[#00f0ff] animate-cursor-blink" />
                ”
              </p>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rotate-45 border-r border-b border-cyan-400/40 bg-[#080D22]"
              />
            </div>

            {/* Holographic GP DIGITAL Emblem Showcase */}
            <div className="relative flex h-[300px] w-[300px] sm:h-[370px] sm:w-[370px] items-center justify-center">
              {/* Outer spinning rings */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-cyan-400/20 animate-[spin_28s_linear_infinite]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-5 rounded-full border border-amber-400/20 animate-[spin_22s_linear_infinite_reverse]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-10 rounded-full bg-gradient-to-br from-cyan-500/10 via-transparent to-amber-500/15 blur-2xl"
              />

              {/* Central Glass Medallion with Extracted Logo */}
              <div className="relative z-10 flex h-[230px] w-[230px] sm:h-[280px] sm:w-[280px] flex-col items-center justify-center rounded-full border border-white/[0.12] bg-[#060c1f]/75 backdrop-blur-xl shadow-[0_24px_80px_-20px_rgba(0,0,0,0.9),0_0_50px_rgba(217,164,102,0.16)] animate-float-gentle p-6">
                <img
                  src={PROFILE.logoFull}
                  alt="GP DIGITAL Official Logo"
                  className="w-full h-auto object-contain drop-shadow-[0_10px_28px_rgba(217,164,102,0.35)]"
                />
              </div>

              {/* Role Badge Chip */}
              <div className="absolute -bottom-2 right-0 sm:right-2 z-20 rounded-xl border border-white/[0.12] bg-[#080D22]/90 px-4 py-2.5 backdrop-blur-xl shadow-2xl">
                <div className="text-[10px] font-mono-tech uppercase tracking-[0.16em] text-cyan-300">
                  {t.roleTop}
                </div>
                <div className="font-display text-xs sm:text-sm font-bold tracking-[0.1em] text-white">
                  {t.roleBottom}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 hidden lg:flex items-center justify-center gap-2 text-xs font-mono-tech uppercase tracking-[0.22em] text-slate-500">
          <span className="h-5 w-3 rounded-full border border-slate-600 flex items-start justify-center p-0.5">
            <span className="h-1.5 w-1 rounded-full bg-cyan-400 animate-bounce" />
          </span>
          <span>{t.scrollHint}</span>
        </div>
      </div>
    </section>
  );
}
