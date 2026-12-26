import type { ReactNode } from 'react';

interface BorderBeamButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  variant?: 'cyan' | 'purple' | 'gold';
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

const CONIC_GRADIENTS = {
  cyan: 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, #00f0ff 300deg, #ffffff 335deg, transparent 360deg)',
  purple:
    'conic-gradient(from 0deg, transparent 0deg, transparent 200deg, #a855f7 270deg, #00f0ff 325deg, #ffffff 345deg, transparent 360deg)',
  gold: 'conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #d9a466 290deg, #fde68a 335deg, transparent 360deg)',
};

export function BorderBeamButton({
  href,
  onClick,
  children,
  className = '',
  variant = 'purple',
  ariaLabel,
  target,
  rel,
}: BorderBeamButtonProps) {
  const inner = (
    <span
      className={`relative inline-flex items-center justify-center rounded-full p-[1px] overflow-hidden group ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[260%] w-[260%] animate-beam-spin opacity-90"
        style={{ background: CONIC_GRADIENTS[variant] }}
      />
      <span className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#070C1E]/95 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 group-hover:bg-[#0b1330]">
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} aria-label={ariaLabel} target={target} rel={rel} className="inline-flex">
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={ariaLabel} className="inline-flex">
      {inner}
    </button>
  );
}
