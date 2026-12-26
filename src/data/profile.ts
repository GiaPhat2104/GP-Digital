import type { StatItem } from '../types/portfolio';

export const PROFILE = {
  brandName: 'GP DIGITAL',
  brandShort: 'GP',
  tagline: 'BUILD • CODE • INNOVATE',
  fullName: 'Nguyễn Phan Gia Phát',
  displayName: 'GIA PHAT',
  shortName: 'Phát',
  phoneDisplay: '0915 478 788',
  phoneHref: 'tel:0915478788',
  email: 'phatgia210406@gmail.com',
  emailHref: 'mailto:phatgia210406@gmail.com',
  facebook: 'https://www.facebook.com/share/1Fe2fcXYem/?mibextid=wwXIfr',
  linkedin: 'https://www.linkedin.com/in/gia-ph%C3%A1t-212229449/',
  github: 'https://github.com/GiaPhat2104',
  zalo: 'https://zalo.me/0915478788',
  location: {
    vi: 'TP. Hồ Chí Minh, Việt Nam • UTC+7',
    en: 'Ho Chi Minh City, Vietnam • UTC+7',
    ja: 'ベトナム・ホーチミン市 • UTC+7',
  },
  logoFull: '/images/logo-full.png',
  logoMark: '/images/logo-mark.png',
  logoIcon: '/images/logo-icon.png',
  aiAvatar: '/images/ai-avatar.png',
  aiBanner: '/images/ai-banner.png',
  copyrightYear: 2026,
} as const;

export const STATS: StatItem[] = [
  {
    value: 1,
    suffix: '+',
    label: {
      vi: 'Năm kinh nghiệm',
      en: 'Years Experience',
      ja: '年の実務経験',
    },
  },
  {
    value: 3,
    suffix: '+',
    label: {
      vi: 'Dự án hoàn thành',
      en: 'Completed Projects',
      ja: '完了プロジェクト',
    },
  },
  {
    value: 5,
    suffix: '+',
    label: {
      vi: 'Khách hàng & Đối tác',
      en: 'Clients & Partners',
      ja: 'クライアント・取引先',
    },
  },
];

export const TECH_STACK = [
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Python',
  'Tailwind CSS',
  'PostgreSQL',
  'Docker',
  'REST API',
  'LLM / AI Agents',
  'UI/UX Design',
];

export const HERO_QUOTES = {
  vi: [
    'Tôi không chỉ viết code. Tôi kiến tạo trải nghiệm số tạo ra giá trị thật.',
    'Kết hợp công nghệ Full Stack & AI để giải quyết bài toán doanh nghiệp.',
    'Build • Code • Innovate — GP DIGITAL đồng hành cùng ý tưởng của bạn.',
  ],
  en: [
    'I do not just write code. I craft digital experiences that deliver real impact.',
    'Blending Full Stack engineering with practical AI automation.',
    'Build • Code • Innovate — GP DIGITAL brings your ideas to life.',
  ],
  ja: [
    'コードを書くだけでなく、価値を生むデジタル体験を設計します。',
    'フルスタック開発と実用的なAIでビジネス課題を解決します。',
    'Build • Code • Innovate — GP DIGITALがあなたのアイデアを形にします。',
  ],
};
