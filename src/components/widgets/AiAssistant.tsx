import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, RotateCcw, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { TRANSLATIONS } from '../../data/i18n';
import { QUICK_PROMPTS, generateLocalAiReply } from '../../data/aiKnowledge';
import type { ChatMessage, ChatSource, Language } from '../../types/portfolio';

interface AiAssistantProps {
  lang: Language;
  open: boolean;
  onClose: () => void;
}

function renderFormattedText(content: string) {
  const lines = content.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('*') && part.endsWith('*')) {
            return (
              <em key={pIdx} className="italic text-slate-300">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={pIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

export function AiAssistant({ lang, open, onClose }: AiAssistantProps) {
  const t = TRANSLATIONS[lang].ai;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || thinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    let replyText = '';
    let sources: ChatSource[] = [];
    let mode: 'rag' | 'direct' | 'local' = 'local';

    // Call serverless /api/chat (Qdrant RAG + Gemini) when explicitly enabled in deployment env
    // so local dev and static previews never emit failed POST console warnings.
    if (import.meta.env.VITE_ENABLE_AI_API === 'true') {
      try {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 8000);
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, lang }),
          signal: controller.signal,
        });
        window.clearTimeout(timeoutId);

        if (res.ok) {
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const data = (await res.json()) as {
              reply?: string;
              sources?: ChatSource[];
              mode?: 'rag' | 'direct';
              fallback?: boolean;
            };
            if (!data.fallback && data.reply) {
              replyText = data.reply;
              sources = data.sources ?? [];
              mode = data.mode ?? 'direct';
            }
          }
        }
      } catch {
        // Seamlessly fall back to local knowledge base
      }
    }

    if (!replyText) {
      // Short natural typing delay
      await new Promise((resolve) => window.setTimeout(resolve, 480));
      replyText = generateLocalAiReply(trimmed, lang);
    }

    const aiMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: 'assistant',
      content: replyText,
      timestamp: new Date().toISOString(),
      sources: sources.length > 0 ? sources : undefined,
      mode,
    };

    setThinking(false);
    setMessages((prev) => [...prev, aiMsg]);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const resetChat = () => {
    setMessages([]);
    setInput('');
    setThinking(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label={t.headerTitle}
          className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex flex-col sm:w-[400px] sm:h-[min(640px,calc(100dvh-3rem))] sm:rounded-2xl border border-white/[0.09] bg-[#080D22] text-slate-200 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.88)] overflow-hidden"
        >
          {/* Header */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/[0.08] px-4 bg-[#070C1E]/90 backdrop-blur-md">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative h-8 w-8 shrink-0">
                <img
                  src={PROFILE.aiAvatar}
                  alt={t.headerTitle}
                  className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15"
                />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#070C1E] bg-emerald-400" />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-medium text-slate-100">{t.headerTitle}</h2>
                <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-slate-500">
                  {t.headerStatus}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label={t.reset}
                  title={t.reset}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            {messages.length === 0 ? (
              <div className="-mx-4">
                {/* Atmospheric Mountain Banner */}
                <div className="relative h-28 w-full overflow-hidden">
                  <img
                    src={PROFILE.aiBanner}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080D22]/40 to-[#080D22]" />
                </div>

                <div className="px-5">
                  <div className="-mt-6 mb-3 relative z-10 inline-flex rounded-full ring-2 ring-[#080D22]">
                    <img
                      src={PROFILE.aiAvatar}
                      alt={t.headerTitle}
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-white/15"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-50">{t.welcomeTitle}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.welcomeBody}</p>

                  {/* Numbered Quick Suggestions (01 - 04) */}
                  <div className="mt-6">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-2">
                      {t.suggestionsLabel}
                    </div>
                    <div className="border-t border-white/[0.08]">
                      {QUICK_PROMPTS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => void sendMessage(item.text[lang])}
                          className="group flex w-full items-center justify-between gap-3 border-b border-white/[0.08] py-3 text-left text-sm text-slate-300 transition-colors hover:text-cyan-200"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono-tech text-[11px] text-slate-500 group-hover:text-cyan-400">
                              {item.index}
                            </span>
                            <span className="truncate">{item.text[lang]}</span>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 pt-4">
                {messages.map((msg) =>
                  msg.role === 'user' ? (
                    <div
                      key={msg.id}
                      className="ml-auto max-w-[85%] rounded-2xl rounded-br-md border border-white/[0.08] bg-white/[0.06] px-4 py-2.5 text-sm text-slate-100"
                    >
                      {msg.content}
                    </div>
                  ) : (
                    <div key={msg.id} className="flex items-start gap-2.5">
                      <img
                        src={PROFILE.logoIcon}
                        alt="GP"
                        className="mt-1 h-5 w-5 shrink-0 rounded-full object-contain bg-[#0a1128] ring-1 ring-white/10 p-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm leading-relaxed text-slate-200">
                          {renderFormattedText(msg.content)}
                        </div>
                        {msg.sources && msg.sources.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {msg.sources.map((src, sIdx) => (
                              <span
                                key={`${msg.id}-src-${sIdx}`}
                                title={`${src.source} (${Math.round(src.score * 100)}%)`}
                                className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-2 py-0.5 font-mono-tech text-[10px] text-cyan-200/90"
                              >
                                <span className="h-1 w-1 rounded-full bg-cyan-400" />
                                <span className="truncate max-w-[160px]">{src.title}</span>
                              </span>
                            ))}
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleCopy(msg.id, msg.content)}
                          className="mt-2 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-slate-500 hover:bg-white/[0.05] hover:text-slate-300 transition-colors"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span className="text-emerald-400">{t.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{t.copy}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ),
                )}

                {thinking && (
                  <div className="flex items-center gap-2.5">
                    <img
                      src={PROFILE.logoIcon}
                      alt="GP"
                      className="h-5 w-5 shrink-0 rounded-full object-contain bg-[#0a1128] ring-1 ring-white/10 p-0.5"
                    />
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-2">
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                      <span className="typing-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    </div>
                  </div>
                )}

                <div ref={endRef} />
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="shrink-0 border-t border-white/[0.08] bg-[#070C1E]/95 p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-white/[0.1] bg-white/[0.03] px-3 py-2 focus-within:border-white/25 transition-colors">
              <textarea
                id="ai-assistant-input"
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t.placeholder}
                className="max-h-24 flex-1 resize-none bg-transparent py-1 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                disabled={!input.trim() || thinking}
                onClick={() => void sendMessage(input)}
                aria-label="Send message"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950 transition-all hover:bg-cyan-300 disabled:bg-white/[0.06] disabled:text-slate-500"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center font-mono-tech text-[9px] uppercase tracking-[0.2em] text-slate-600">
              {t.disclaimer}
            </p>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
