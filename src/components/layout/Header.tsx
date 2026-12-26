import { useEffect, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';
import { BorderBeamButton } from '../ui/BorderBeamButton';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const LANG_OPTIONS: Array<{ code: Language; label: string; short: string; flag: string }> = [
  { code: 'vi', label: 'Tiếng Việt', short: 'VI', flag: 'VN' },
  { code: 'en', label: 'English', short: 'EN', flag: 'US' },
  { code: 'ja', label: '日本語', short: 'JA', flag: 'JP' },
];

export function Header({ lang, onChangeLang }: HeaderProps) {
  const t = TRANSLATIONS[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: t.home, href: '#hero' },
    { id: 'about', label: t.about, href: '#about' },
    { id: 'projects', label: t.projects, href: '#projects' },
    { id: 'credentials', label: t.credentials, href: '#credentials' },
    { id: 'contact', label: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const currentLang = LANG_OPTIONS.find((o) => o.code === lang) ?? LANG_OPTIONS[0];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070C1E]/80 backdrop-blur-xl border-b border-white/[0.08] py-3'
            : 'bg-transparent py-4 md:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label={PROFILE.brandName}
          >
            <div className="relative flex h-9 w-12 items-center justify-center">
              <img
                src={PROFILE.logoMark}
                alt="GP DIGITAL Logo"
                className="h-8 w-auto object-contain drop-shadow-[0_0_12px_rgba(217,164,102,0.35)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.14em] text-white">
                <span className="text-gold-gradient">GP</span>{' '}
                <span className="text-slate-100">DIGITAL</span>
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.2em] text-slate-400 mt-0.5">
                {PROFILE.shortName.toUpperCase()} • STUDIO
              </span>
            </div>
          </a>

          {/* Center Floating Pill Navbar (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0a1128]/70 px-1.5 py-1.5 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)]"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-cyan-400/50 bg-cyan-400/10 shadow-[0_0_18px_rgba(0,240,255,0.2)]"
                    />
                  )}
                  {isActive && (
                    <span className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]" />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0a1128]/80 px-3 py-1.5 text-xs font-mono-tech font-medium text-slate-100 hover:border-cyan-400/40 transition-colors"
                aria-label="Switch language"
              >
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/10 text-[9px] font-bold text-cyan-300">
                  {currentLang.flag}
                </span>
                <span>{currentLang.short}</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-40 rounded-xl border border-white/[0.1] bg-[#080D22]/95 p-1.5 backdrop-blur-xl shadow-2xl"
                  >
                    {LANG_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          onChangeLang(opt.code);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          lang === opt.code
                            ? 'bg-cyan-400/15 text-cyan-300'
                            : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="font-mono-tech text-[10px] opacity-70">{opt.short}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Glowing Call Now CTA */}
            <div className="hidden sm:inline-flex">
              <BorderBeamButton href={PROFILE.phoneHref} variant="purple">
                <Phone className="h-3.5 w-3.5 text-cyan-300" />
                <span>{t.callNow}</span>
              </BorderBeamButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-[#0a1128]/80 text-slate-200 hover:border-cyan-400/50 transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-screen Overlay Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070C1E]/95 backdrop-blur-2xl flex flex-col p-6"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <img src={PROFILE.logoMark} alt={PROFILE.brandName} className="h-8 w-auto" />
                <span className="font-display text-sm font-bold tracking-[0.14em] text-gold-gradient">
                  {PROFILE.brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <BorderBeamButton href={PROFILE.phoneHref} variant="purple" className="w-full">
                <Phone className="h-4 w-4 text-cyan-300" />
                <span>
                  {t.callNow} · {PROFILE.phoneDisplay}
                </span>
              </BorderBeamButton>
            </div>

            <nav className="mt-8 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-transparent px-4 py-3.5 text-lg font-medium text-slate-200 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-cyan-300 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-slate-500">→</span>
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-2">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onChangeLang(opt.code);
                      setMobileOpen(false);
                    }}
                    className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors ${
                      lang === opt.code
                        ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/[0.08] bg-white/[0.03] text-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
