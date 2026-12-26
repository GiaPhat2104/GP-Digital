import { ArrowUp, Mail, Phone, ExternalLink } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import { useClock } from '../../hooks/useClock';
import type { Language } from '../../types/portfolio';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const clock = useClock();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#030712] pt-16 pb-24 sm:pb-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Brand Bio */}
          <div className="md:col-span-4">
            <a href="#hero" className="inline-flex items-center gap-3 mb-4 group">
              <img
                src={PROFILE.logoFull}
                alt={PROFILE.brandName}
                className="h-14 w-auto object-contain drop-shadow-[0_0_16px_rgba(217,164,102,0.28)]"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-400 max-w-xs">{t.footer.bio}</p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-4">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#hero" className="hover:text-cyan-300 transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-cyan-300 transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-cyan-300 transition-colors">
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#credentials" className="hover:text-cyan-300 transition-colors">
                  {t.nav.credentials}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-cyan-300 transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Phone className="h-4 w-4 text-cyan-400/80" />
                  <span>{PROFILE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-cyan-400/80 shrink-0" />
                  <span>{PROFILE.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Social */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-4">
              {t.footer.socialTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <span>Facebook</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
                >
                  <span>Zalo ({PROFILE.phoneDisplay})</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Display Watermark */}
        <div className="mt-14 select-none overflow-hidden text-center border-t border-white/[0.06] pt-6">
          <div className="font-display font-bold tracking-[0.12em] leading-none text-[clamp(3.2rem,12vw,9.5rem)] text-white/[0.04]">
            GP DIGITAL
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-white/[0.06] pt-6 sm:pr-44 text-xs text-slate-500">
          <p>
            © {PROFILE.copyrightYear} {PROFILE.fullName} ({PROFILE.brandName}). {t.footer.rights}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.footer.cityLabel} {clock} GMT+7
            </span>

            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
