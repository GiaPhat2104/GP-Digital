import type { CredentialGroup, ExperienceItem } from '../types/portfolio';

export const CREDENTIAL_GROUPS: CredentialGroup[] = [
  {
    id: 'fullstack',
    provider: 'Web Engineering',
    title: {
      vi: 'Full Stack & Frontend Hiện Đại',
      en: 'Modern Full Stack & Frontend',
      ja: 'モダンフルスタック・フロントエンド',
    },
    count: 4,
    year: '2025 – 2026',
    accent: '#00f0ff',
    items: [
      'React 19 & Next.js App Router Architecture',
      'TypeScript Strict Mode & Modular Design',
      'Tailwind CSS & Motion Engineering',
      'RESTful API & PostgreSQL Database Design',
    ],
  },
  {
    id: 'ai-automation',
    provider: 'AI & Automation',
    title: {
      vi: 'Ứng Dụng AI & Trợ Lý Thông Minh',
      en: 'Applied AI & Smart Assistants',
      ja: '応用AI・スマートアシスタント',
    },
    count: 3,
    year: '2025 – 2026',
    accent: '#d9a466',
    items: [
      'Prompt Engineering & AI Workflow Design',
      'Chatbot / Knowledge Base Integration',
      'Serverless API Integration (OpenAI / Gemini)',
    ],
  },
  {
    id: 'deployment',
    provider: 'Cloud & DevOps',
    title: {
      vi: 'Triển Khai, Hiệu Năng & Bảo Mật',
      en: 'Deployment, Performance & Security',
      ja: 'デプロイ・パフォーマンス・セキュリティ',
    },
    count: 3,
    year: '2025 – 2026',
    accent: '#38bdf8',
    items: [
      'Vercel / Netlify / Cloudflare Pages CI/CD',
      'Core Web Vitals & SEO Technical Setup',
      'Docker Basics & Environment Secrets Hygiene',
    ],
  },
  {
    id: 'ui-ux',
    provider: 'UI / UX Craft',
    title: {
      vi: 'Thiết Kế Giao Diện & Tối Ưu Chuyển Đổi',
      en: 'UI/UX Craft & Conversion Design',
      ja: 'UI/UX・コンバージョン設計',
    },
    count: 2,
    year: '2025 – nay',
    accent: '#a855f7',
    items: [
      'Design System & Responsive Dark UI',
      'Interactive Prototyping & Micro-interactions',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-gp-digital',
    period: '2025 – nay',
    role: {
      vi: 'Founder · AI & Full Stack Developer',
      en: 'Founder · AI & Full Stack Developer',
      ja: '創設者 · AI & フルスタック開発者',
    },
    org: 'GP DIGITAL',
    description: {
      vi: 'Thiết kế và phát triển website thương hiệu, landing page chuyển đổi cao, hệ thống quản trị web và trợ lý AI tự động hóa cho khách hàng cá nhân & doanh nghiệp.',
      en: 'Designing and engineering brand websites, high-converting landing pages, web dashboards, and AI assistant automation for creators and businesses.',
      ja: '個人・企業向けにブランドサイト、LP、管理ダッシュボード、AIチャットボットを企画・開発。',
    },
    tags: ['React', 'Next.js', 'TypeScript', 'AI Agents'],
  },
  {
    id: 'exp-freelance',
    period: '2025 – nay',
    role: {
      vi: 'Freelance Web Developer & UI/UX Designer',
      en: 'Freelance Web Developer & UI/UX Designer',
      ja: 'フリーランスWeb開発・UI/UXデザイナー',
    },
    org: 'Independent Projects',
    description: {
      vi: 'Hợp tác trực tiếp cùng 5+ khách hàng & đối tác để số hóa hiện diện trực tuyến, tối ưu tốc độ tải trang, SEO kỹ thuật và trải nghiệm di động.',
      en: 'Partnered directly with 5+ clients to build digital storefronts, optimize Core Web Vitals, technical SEO, and mobile-first user journeys.',
      ja: '5社以上のクライアントと協業し、Web構築・表示速度改善・SEO・モバイルUX最適化を推進。',
    },
    tags: ['Tailwind CSS', 'Node.js', 'PostgreSQL', 'SEO'],
  },
  {
    id: 'exp-learning',
    period: '2025 – nay',
    role: {
      vi: 'Nghiên cứu & Thực chiến Full Stack / AI Systems',
      en: 'Full Stack & Applied AI Engineering Focus',
      ja: 'フルスタック・応用AI技術の探求',
    },
    org: 'TP. Hồ Chí Minh, Việt Nam',
    description: {
      vi: 'Liên tục cập nhật hệ sinh thái công nghệ hiện đại: React 19, TypeScript, kiến trúc Serverless, tích hợp LLM và tự động hóa quy trình triển khai sản phẩm chuẩn thực tế.',
      en: 'Continuously mastering modern ecosystems: React 19, TypeScript, serverless architectures, LLM integration, and production deployment pipelines.',
      ja: 'React 19、TypeScript、サーバーレス構成、LLM連携など最新技術の実装力を継続的に強化。',
    },
    tags: ['Python', 'Docker', 'LLM', 'CI/CD'],
  },
];
