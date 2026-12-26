import { useState } from 'react';
import type { Language } from './types/portfolio';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { StarfieldCanvas } from './components/effects/StarfieldCanvas';
import { CustomCursor } from './components/effects/CustomCursor';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Projects } from './components/sections/Projects';
import { Credentials } from './components/sections/Credentials';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { FloatingActions } from './components/widgets/FloatingActions';
import { AiAssistant } from './components/widgets/AiAssistant';

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [aiOpen, setAiOpen] = useState(false);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-[#030712] text-slate-100">
        {/* Global Animated Ambient Effects */}
        <StarfieldCanvas />
        <CustomCursor />

        {/* Fixed Navigation */}
        <Header lang={lang} onChangeLang={setLang} />

        {/* Main Sections (Partners strip intentionally omitted) */}
        <main className="relative z-10">
          <Hero lang={lang} onOpenAi={() => setAiOpen(true)} />
          <About lang={lang} />
          <Projects lang={lang} />
          <Credentials lang={lang} />
          <Contact lang={lang} />
        </main>

        {/* Footer */}
        <Footer lang={lang} />

        {/* Bottom-Right Floating Stack + AI Assistant Drawer */}
        <FloatingActions lang={lang} aiOpen={aiOpen} onToggleAi={() => setAiOpen((prev) => !prev)} />
        <AiAssistant lang={lang} open={aiOpen} onClose={() => setAiOpen(false)} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
