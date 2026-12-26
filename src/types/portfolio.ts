export type Language = 'vi' | 'en' | 'ja';

export interface StatItem {
  value: number;
  suffix: string;
  label: Record<Language, string>;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Record<Language, string>;
  metricValue: string;
  metricLabel: Record<Language, string>;
  shortDesc: Record<Language, string>;
  fullDesc: Record<Language, string>;
  highlights: Record<Language, string[]>;
  tags: string[];
  accent: string;
  previewType: 'dashboard' | 'ai-chat' | 'ecommerce' | 'analytics' | 'landing' | 'automation';
  demoUrl?: string;
  year: string;
  role: Record<Language, string>;
  isTemplate?: boolean;
}

export interface CredentialGroup {
  id: string;
  provider: string;
  title: Record<Language, string>;
  count: number;
  year: string;
  accent: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: Record<Language, string>;
  org: string;
  description: Record<Language, string>;
  tags: string[];
}

export interface ChatSource {
  title: string;
  source: string;
  score: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: ChatSource[];
  mode?: 'rag' | 'direct' | 'local';
}

export interface QuickPrompt {
  id: string;
  index: string;
  text: Record<Language, string>;
}
