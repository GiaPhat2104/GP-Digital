import { Facebook } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import type { Language } from '../../types/portfolio';

interface FloatingActionsProps {
  lang: Language;
  aiOpen: boolean;
  onToggleAi: () => void;
}

export function FloatingActions({ lang, aiOpen, onToggleAi }: FloatingActionsProps) {
  const t = TRANSLATIONS[lang].ai;

  if (aiOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {/* Zalo Button */}
      <a
        href={PROFILE.zalo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0068FF] shadow-[0_8px_24px_rgba(0,104,255,0.35)] transition-transform duration-200 hover:scale-110"
      >
        <span className="font-display text-[12px] font-extrabold tracking-tight">Zalo</span>
      </a>

      {/* Facebook / Messenger Button */}
      <a
        href={PROFILE.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#00B2FF] via-[#006AFF] to-[#A033FF] text-white shadow-[0_8px_24px_rgba(0,106,255,0.38)] transition-transform duration-200 hover:scale-110"
      >
        <Facebook className="h-4.5 w-4.5" />
      </a>

      {/* AI Assistant Trigger Button */}
      <button
        type="button"
        onClick={onToggleAi}
        aria-label={t.buttonLabel}
        className="group relative flex items-center gap-2 rounded-full border border-white/[0.16] bg-[#080D22]/90 pl-1 pr-3.5 py-1 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(0,240,255,0.2)] transition-all duration-300 hover:border-cyan-400/60 hover:scale-[1.03]"
      >
        <span className="relative h-9 w-9 shrink-0 rounded-full overflow-hidden ring-2 ring-white/80">
          <img
            src={PROFILE.aiAvatar}
            alt="AI Assistant Avatar"
            className="h-full w-full object-cover"
          />
        </span>
        {/* Green Online Status Dot */}
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-8 h-2.5 w-2.5 rounded-full border-2 border-[#080D22] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
        />
        <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-slate-100 group-hover:text-cyan-300 transition-colors">
          {t.buttonLabel}
        </span>
      </button>
    </div>
  );
}
