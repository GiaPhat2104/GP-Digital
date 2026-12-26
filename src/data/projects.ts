import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gp-ai-assistant',
    title: 'GP Digital AI Assistant Hub',
    category: {
      vi: 'Full Stack / AI & Tự động hóa',
      en: 'Full Stack / AI & Automation',
      ja: 'フルスタック / AI・自動化',
    },
    metricValue: '< 250ms',
    metricLabel: {
      vi: 'Tốc độ phản hồi AI tư vấn',
      en: 'AI response latency',
      ja: 'AI応答レイテンシ',
    },
    shortDesc: {
      vi: 'Nền tảng trợ lý AI đa kênh hỗ trợ tư vấn khách hàng 24/7, tích hợp kịch bản thông minh và chuyển tiếp nhanh về Zalo/Hotline.',
      en: 'Omnichannel AI assistant platform providing 24/7 customer support with smart routing to Zalo and Hotline.',
      ja: 'Zalo・電話へのスマート連携を備えた24時間対応AIアシスタント基盤。',
    },
    fullDesc: {
      vi: 'Xây dựng hệ thống chatbot tư vấn tự động cho cá nhân và doanh nghiệp nhỏ, giúp phản hồi tức thì câu hỏi về dịch vụ, báo giá, công nghệ và thu thập lead chất lượng. Hỗ trợ giao diện dark tech hiện đại và tích hợp sẵn API Serverless để kết nối OpenAI/Gemini dễ dàng khi deploy.',
      en: 'Built an automated consulting chatbot for creators and SMBs, delivering instant answers about services, pricing, tech stack, and lead capture. Features a sleek dark UI and a serverless API layer ready for OpenAI/Gemini keys.',
      ja: '個人・中小企業向けの自動相談チャットボットを構築。サービス案内や見積相談、リード獲得を高速化します。',
    },
    highlights: {
      vi: [
        'Phản hồi nhanh chóng với kho tri thức tùy biến theo từng thương hiệu',
        'Tích hợp nút chuyển nhanh sang Zalo, Facebook & gọi điện trực tiếp',
        'Sẵn sàng kết nối Serverless API (OpenAI / Gemini) không lo lộ key',
      ],
      en: [
        'Fast responses powered by customizable brand knowledge bases',
        'Direct handoff to Zalo, Facebook, and phone calls',
        'Serverless API ready for OpenAI / Gemini without exposing secrets',
      ],
      ja: [
        'ブランドごとにカスタマイズ可能な高速ナレッジ応答',
        'Zalo・Facebook・電話へのシームレスな導線',
        'APIキーを安全に保護するサーバーレス構成',
      ],
    },
    tags: ['React', 'TypeScript', 'Node.js', 'Qdrant RAG'],
    accent: '#00f0ff',
    previewType: 'ai-chat',
    demoUrl: 'https://gp-digital-ai-hub-lfz9.vercel.app',
    year: '2026',
    role: {
      vi: 'Thiết kế & Phát triển Full Stack',
      en: 'Full Stack Design & Engineering',
      ja: 'フルスタック設計・開発',
    },
  },
  {
    id: 'gp-commerce-web',
    title: 'GP Commerce & Booking Platform',
    category: {
      vi: 'Full Stack / Web Doanh Nghiệp',
      en: 'Full Stack / Business Web',
      ja: 'フルスタック / ビジネスWeb',
    },
    metricValue: '98/100',
    metricLabel: {
      vi: 'Điểm hiệu năng Lighthouse',
      en: 'Lighthouse performance score',
      ja: 'Lighthouse パフォーマンス',
    },
    shortDesc: {
      vi: 'Website giới thiệu sản phẩm, đặt lịch tư vấn và quản lý đơn hàng tối ưu SEO, tốc độ tải siêu nhanh trên di động.',
      en: 'SEO-first product showcase, booking workflow, and order management web platform with blazing mobile speed.',
      ja: 'SEO最適化と高速表示を実現した製品紹介・予約・受注管理プラットフォーム。',
    },
    fullDesc: {
      vi: 'Thiết kế và lập trình trọn gói hệ thống web thương mại hiện đại cho khách hàng vừa và nhỏ: từ giao diện chuẩn UX/UI, luồng đặt lịch & giỏ hàng mượt mà cho tới bảng điều khiển quản lý nội dung trực quan.',
      en: 'End-to-end modern web platform featuring refined UI/UX, frictionless booking and cart flows, and an intuitive admin dashboard for growing brands.',
      ja: 'UI/UX設計から予約・カート機能、管理画面まで一貫開発したモダンWebプラットフォーム。',
    },
    highlights: {
      vi: [
        'Tối ưu Core Web Vitals, Responsive hoàn hảo mọi kích thước màn hình',
        'Quy trình đặt lịch & gửi yêu cầu tự động thông báo qua Email/Zalo',
        'Kiến trúc tách module rõ ràng, dễ dàng mở rộng tính năng mới',
      ],
      en: [
        'Optimized Core Web Vitals and responsive layout across all screens',
        'Automated booking and inquiry alerts via Email/Zalo',
        'Clean modular architecture for effortless future scaling',
      ],
      ja: [
        'Core Web Vitals最適化と完全レスポンシブ設計',
        'メール・Zalo連携の自動通知ワークフロー',
        '機能拡張が容易なモジュール構成',
      ],
    },
    tags: ['React', 'TypeScript', 'PostgreSQL', 'REST API'],
    accent: '#d9a466',
    previewType: 'ecommerce',
    demoUrl: 'https://gp-commerce-booking.vercel.app',
    year: '2026',
    role: {
      vi: 'Full Stack Developer & UI/UX',
      en: 'Full Stack Developer & UI/UX',
      ja: 'フルスタック開発・UI/UX',
    },
  },
  {
    id: 'gp-analytics-portal',
    title: 'GP Smart Workflow & Dashboard',
    category: {
      vi: 'SaaS / Quản trị & Phân tích',
      en: 'SaaS / Operations & Analytics',
      ja: 'SaaS / 管理・分析',
    },
    metricValue: '3x',
    metricLabel: {
      vi: 'Tăng tốc quy trình báo cáo',
      en: 'Faster reporting workflow',
      ja: 'レポート業務の高速化',
    },
    shortDesc: {
      vi: 'Hệ thống bảng điều khiển theo dõi hiệu suất công việc, quản lý khách hàng tiềm năng và trực quan hóa dữ liệu thời gian thực.',
      en: 'Real-time operations dashboard for tracking KPIs, managing leads, and visualizing performance metrics.',
      ja: 'KPI進捗・リード管理・データ可視化を統合したリアルタイム管理ダッシュボード。',
    },
    fullDesc: {
      vi: 'Giải pháp dashboard tập trung giúp chủ doanh nghiệp nắm bắt doanh thu, trạng thái dự án và nguồn khách hàng chỉ trên một màn hình duy nhất, giảm thiểu thao tác Excel thủ công.',
      en: 'Centralized dashboard helping business owners monitor revenue, project milestones, and acquisition channels in a single clean interface.',
      ja: '売上・案件状況・集客チャネルを一画面で把握し、手作業の集計を大幅に削減します。',
    },
    highlights: {
      vi: [
        'Biểu đồ trực quan, bộ lọc nhanh theo thời gian thực',
        'Quản lý pipeline khách hàng & trạng thái triển khai rõ ràng',
        'Giao diện Dark Mode chuyên nghiệp, giảm mỏi mắt khi sử dụng lâu',
      ],
      en: [
        'Interactive charts with real-time filtering',
        'Clear customer pipeline and delivery tracking',
        'Sleek dark mode engineered for extended focus',
      ],
      ja: [
        'リアルタイム絞り込みに対応したインタラクティブチャート',
        '分かりやすい顧客パイプラインと進捗管理',
        '長時間の作業に配慮したダークモードUI',
      ],
    },
    tags: ['React', 'TypeScript', 'Python', 'Docker'],
    accent: '#38bdf8',
    previewType: 'analytics',
    year: '2025',
    role: {
      vi: 'Frontend Lead & Backend API',
      en: 'Frontend Lead & Backend API',
      ja: 'フロントエンド・API設計',
    },
  },
  {
    id: 'gp-digital-studio-template',
    title: 'GP Studio Showcase System',
    category: {
      vi: 'Creative Web / Portfolio',
      en: 'Creative Web / Portfolio',
      ja: 'クリエイティブWeb / ポートフォリオ',
    },
    metricValue: '60 FPS',
    metricLabel: {
      vi: 'Hiệu ứng mượt mà đa thiết bị',
      en: 'Smooth motion across devices',
      ja: '滑らかな60FPSアニメーション',
    },
    shortDesc: {
      vi: 'Mẫu landing page thương hiệu cá nhân & studio công nghệ với hiệu ứng Canvas 3D, viền phát sáng và ngôn ngữ đa quốc gia.',
      en: 'Signature personal & studio landing system with 3D canvas visuals, glowing beams, and multilingual support.',
      ja: '3Dキャンバス演出・発光ボーダー・多言語対応を備えたポートフォリオシステム。',
    },
    fullDesc: {
      vi: 'Bộ khung thiết kế hiện đại tối ưu chuyển đổi cho cá nhân công nghệ, freelancer và agency số. Tích hợp sẵn hiệu ứng con trỏ phát sáng, quả địa cầu 3D tương tác, bộ chuyển đổi ngôn ngữ VI/EN/JA và cấu hình deploy chuẩn Vercel/Netlify.',
      en: 'Modern conversion-focused landing system for technologists, freelancers, and digital agencies with interactive 3D globe, custom cursor, VI/EN/JA switching, and zero-config deployment.',
      ja: 'フリーランスやデジタルスタジオ向けの多言語対応モダンテンプレート。',
    },
    highlights: {
      vi: [
        'Đa ngôn ngữ linh hoạt (Tiếng Việt / English / 日本語)',
        'Hiệu ứng nền Canvas 3D nhẹ, tối ưu GPU và thân thiện thiết bị di động',
        'Sẵn sàng deploy lên Vercel, Netlify, Cloudflare Pages chỉ trong 1 phút',
      ],
      en: [
        'Built-in multilingual switching (Vietnamese / English / Japanese)',
        'Lightweight GPU-friendly 3D canvas backgrounds',
        'One-minute deployment to Vercel, Netlify, or Cloudflare Pages',
      ],
      ja: [
        'ベトナム語・英語・日本語のスムーズな切替',
        '軽量かつ滑らかな3Dキャンバス背景',
        'Vercel・Netlify・Cloudflareへの簡単デプロイ',
      ],
    },
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Canvas API'],
    accent: '#a855f7',
    previewType: 'landing',
    year: '2026',
    role: {
      vi: 'Creative Developer',
      en: 'Creative Developer',
      ja: 'クリエイティブデベロッパー',
    },
    isTemplate: true,
  },
];
