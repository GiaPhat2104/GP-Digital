import type { Language } from '../types/portfolio';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      projects: string;
      credentials: string;
      contact: string;
      callNow: string;
    };
    hero: {
      greeting: string;
      headlinePrefix: string;
      headlineHighlight: string;
      headlineSuffix: string;
      bio: string;
      ctaStart: string;
      ctaProjects: string;
      roleTop: string;
      roleBottom: string;
      scrollHint: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      summary: string;
      stackTitle: string;
      ctaWork: string;
      availableBadge: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      subheading: string;
      viewDetail: string;
      close: string;
      highlightsTitle: string;
      roleLabel: string;
      yearLabel: string;
      discussProject: string;
      templateBadge: string;
      caseStudyBadge: string;
    };
    credentials: {
      eyebrow: string;
      heading: string;
      timelineEyebrow: string;
      timelineHeading: string;
      itemsLabel: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      phoneLabel: string;
      emailLabel: string;
      formToggleOpen: string;
      formToggleClose: string;
      firstName: string;
      lastName: string;
      emailPlaceholder: string;
      phonePlaceholder: string;
      topicLabel: string;
      topics: string[];
      messagePlaceholder: string;
      submitBtn: string;
      successTitle: string;
      successDesc: string;
      sendAnother: string;
    };
    footer: {
      bio: string;
      navTitle: string;
      contactTitle: string;
      socialTitle: string;
      rights: string;
      backToTop: string;
      cityLabel: string;
    };
    ai: {
      buttonLabel: string;
      headerTitle: string;
      headerStatus: string;
      welcomeTitle: string;
      welcomeBody: string;
      suggestionsLabel: string;
      placeholder: string;
      disclaimer: string;
      copy: string;
      copied: string;
      reset: string;
      close: string;
    };
  }
> = {
  vi: {
    nav: {
      home: 'Trang chủ',
      about: 'Giới thiệu',
      projects: 'Dự án',
      credentials: 'Năng lực',
      contact: 'Liên hệ',
      callNow: 'Gọi ngay',
    },
    hero: {
      greeting: 'Xin chào! Tôi là',
      headlinePrefix: 'Kiến tạo ',
      headlineHighlight: 'Trải nghiệm Số',
      headlineSuffix: ' & Hệ thống AI Thực chiến',
      bio: 'GP DIGITAL – Không gian sáng tạo số của Nguyễn Phan Gia Phát. Tôi thiết kế và xây dựng website hiện đại, ứng dụng Full Stack và giải pháp AI tự động hóa với mã nguồn tinh gọn và hiệu năng tối ưu.',
      ctaStart: 'Bắt đầu ngay',
      ctaProjects: 'Xem dự án',
      roleTop: 'Full Stack Developer &',
      roleBottom: 'AI SOLUTIONS BUILDER',
      scrollHint: 'Cuộn để khám phá',
    },
    about: {
      eyebrow: 'GIỚI THIỆU',
      heading: 'Tại sao khách hàng tin chọn GP DIGITAL để hiện thực hóa Web & AI?',
      summary:
        'Tôi là Nguyễn Phan Gia Phát, người sáng lập GP DIGITAL. Tập trung vào sự kết hợp giữa thẩm mỹ giao diện hiện đại, kỹ thuật lập trình vững chắc và AI thực chiến để tạo ra sản phẩm chạy mượt mà, chuẩn SEO và sẵn sàng mở rộng.',
      stackTitle: 'Năng lực Công nghệ Cốt lõi',
      ctaWork: 'Hợp tác cùng tôi',
      availableBadge: 'Sẵn sàng nhận dự án mới',
    },
    projects: {
      eyebrow: 'DỰ ÁN NỔI BẬT',
      heading: 'Tôi đã xây dựng những sản phẩm công nghệ thực tế nào?',
      subheading: 'Chọn một dự án để xem chi tiết giải pháp, kiến trúc và hiệu quả đạt được.',
      viewDetail: 'Xem chi tiết',
      close: 'Đóng',
      highlightsTitle: 'Điểm nổi bật',
      roleLabel: 'Vai trò',
      yearLabel: 'Năm',
      discussProject: 'Trao đổi dự án tương tự',
      templateBadge: 'Showcase / Template',
      caseStudyBadge: 'Dự án thực tế',
    },
    credentials: {
      eyebrow: 'NĂNG LỰC & CHUYÊN MÔN',
      heading: 'Những trụ cột công nghệ tạo nên chất lượng của GP DIGITAL',
      timelineEyebrow: 'LỘ TRÌNH THỰC CHIẾN',
      timelineHeading: 'Hành trình phát triển & kinh nghiệm',
      itemsLabel: 'kỹ năng trọng tâm',
    },
    contact: {
      eyebrow: 'LIÊN HỆ',
      heading: 'Làm thế nào để bắt đầu hợp tác & liên hệ với tôi?',
      subtitle: 'Có bất kỳ câu hỏi hoặc ý tưởng nào? Hãy gửi lời nhắn ngay cho Phát hoặc kết nối trực tiếp qua Zalo / Hotline!',
      phoneLabel: 'Hotline / Zalo',
      emailLabel: 'Email trực tiếp',
      formToggleOpen: 'Gửi tin nhắn',
      formToggleClose: 'Thu gọn biểu mẫu',
      firstName: 'Tên',
      lastName: 'Họ & tên đệm',
      emailPlaceholder: 'email@domain.com',
      phonePlaceholder: '09xx xxx xxx',
      topicLabel: 'Chủ đề quan tâm',
      topics: ['Trao đổi chung', 'Phát triển Web / App', 'Giải pháp AI & Chatbot', 'Thiết kế UI/UX & Hệ thống'],
      messagePlaceholder: 'Mô tả ngắn gọn về ý tưởng, mục tiêu hoặc thời gian dự kiến của bạn...',
      submitBtn: 'Gửi tin nhắn',
      successTitle: 'Đã ghi nhận lời nhắn của bạn!',
      successDesc: 'Cảm ơn bạn đã liên hệ GP DIGITAL. Bạn cũng có thể mở Zalo để Phát phản hồi nhanh nhất.',
      sendAnother: 'Gửi tin nhắn khác',
    },
    footer: {
      bio: 'GP DIGITAL – Build • Code • Innovate. Kiến tạo sản phẩm Web, Full Stack & AI thực chiến bởi Nguyễn Phan Gia Phát.',
      navTitle: 'Điều hướng',
      contactTitle: 'Liên hệ',
      socialTitle: 'Mạng xã hội',
      rights: 'Bảo lưu mọi quyền.',
      backToTop: 'Về đầu trang',
      cityLabel: 'TP. Hồ Chí Minh',
    },
    ai: {
      buttonLabel: 'TRỢ LÝ AI',
      headerTitle: 'Trợ lý AI của Phát',
      headerStatus: 'TRỰC TUYẾN • SẴN SÀNG HỖ TRỢ',
      welcomeTitle: 'Hỏi mình bất cứ điều gì về Phát',
      welcomeBody:
        'Xin chào! Tôi là trợ lý AI của GP DIGITAL (Nguyễn Phan Gia Phát). Bạn có thể hỏi tôi về kinh nghiệm, kỹ năng công nghệ, dự án nổi bật hoặc cách liên hệ nhanh nhé!',
      suggestionsLabel: 'GỢI Ý',
      placeholder: 'Hỏi về kỹ năng, dự án AI của Phát...',
      disclaimer: 'AI CÓ THỂ TRẢ LỜI CHƯA CHÍNH XÁC',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      reset: 'Đoạn chat mới',
      close: 'Đóng',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      credentials: 'Capabilities',
      contact: 'Contact',
      callNow: 'Call now',
    },
    hero: {
      greeting: "Hello! I'm",
      headlinePrefix: 'Crafting ',
      headlineHighlight: 'Digital Experiences',
      headlineSuffix: ' & Practical AI Systems',
      bio: 'GP DIGITAL – The digital engineering studio of Nguyen Phan Gia Phat. I build modern web applications, Full Stack systems, and practical AI automation with clean code and optimal performance.',
      ctaStart: 'Get started',
      ctaProjects: 'View projects',
      roleTop: 'Full Stack Developer &',
      roleBottom: 'AI SOLUTIONS BUILDER',
      scrollHint: 'Scroll to explore',
    },
    about: {
      eyebrow: 'ABOUT',
      heading: 'Why clients partner with GP DIGITAL to build Web & AI?',
      summary:
        "I'm Nguyen Phan Gia Phat, founder of GP DIGITAL. I combine modern visual craft, solid software engineering, and applied AI to ship fast, SEO-ready, and scalable products.",
      stackTitle: 'Core Technology Stack',
      ctaWork: 'Work with me',
      availableBadge: 'Available for new projects',
    },
    projects: {
      eyebrow: 'FEATURED PROJECTS',
      heading: 'What real-world solutions have I built?',
      subheading: 'Select any project to explore architecture, highlights, and measurable outcomes.',
      viewDetail: 'View details',
      close: 'Close',
      highlightsTitle: 'Key highlights',
      roleLabel: 'Role',
      yearLabel: 'Year',
      discussProject: 'Discuss a similar project',
      templateBadge: 'Showcase / Template',
      caseStudyBadge: 'Case Study',
    },
    credentials: {
      eyebrow: 'CAPABILITIES & CRAFT',
      heading: 'Technical pillars powering every GP DIGITAL product',
      timelineEyebrow: 'JOURNEY',
      timelineHeading: 'Growth path & hands-on experience',
      itemsLabel: 'core skills',
    },
    contact: {
      eyebrow: 'CONTACT',
      heading: 'How to start collaborating & reach out?',
      subtitle: 'Have an idea or question? Leave a message below or connect instantly via Zalo / Phone!',
      phoneLabel: 'Hotline / Zalo',
      emailLabel: 'Direct Email',
      formToggleOpen: 'Send a message',
      formToggleClose: 'Hide form',
      firstName: 'First name',
      lastName: 'Last name',
      emailPlaceholder: 'you@domain.com',
      phonePlaceholder: '+84 9xx xxx xxx',
      topicLabel: 'Topic',
      topics: ['General Inquiry', 'Web / App Development', 'AI & Chatbot Solutions', 'UI/UX & Systems'],
      messagePlaceholder: 'Share a brief overview of your goals, scope, or timeline...',
      submitBtn: 'Send message',
      successTitle: 'Message received!',
      successDesc: 'Thanks for reaching out to GP DIGITAL. Feel free to message on Zalo for the fastest reply.',
      sendAnother: 'Send another message',
    },
    footer: {
      bio: 'GP DIGITAL – Build • Code • Innovate. Modern Web, Full Stack & applied AI crafted by Nguyen Phan Gia Phat.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      socialTitle: 'Social',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      cityLabel: 'Ho Chi Minh City',
    },
    ai: {
      buttonLabel: 'AI ASSISTANT',
      headerTitle: "Phat's AI Assistant",
      headerStatus: 'ONLINE • READY TO HELP',
      welcomeTitle: 'Ask me anything about Phat',
      welcomeBody:
        "Hello! I'm the GP DIGITAL AI Assistant. Ask me about Gia Phat's experience, tech stack, featured projects, or direct contact channels!",
      suggestionsLabel: 'SUGGESTIONS',
      placeholder: "Ask about Phat's skills, AI projects...",
      disclaimer: 'AI RESPONSES MAY VARY',
      copy: 'Copy',
      copied: 'Copied',
      reset: 'New chat',
      close: 'Close',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      about: '紹介',
      projects: 'プロジェクト',
      credentials: '強み',
      contact: 'お問い合わせ',
      callNow: '今すぐ連絡',
    },
    hero: {
      greeting: 'こんにちは！私は',
      headlinePrefix: '次世代の',
      headlineHighlight: 'デジタル体験',
      headlineSuffix: 'とAIシステムを構築',
      bio: 'GP DIGITAL – グエン・ファン・ザ・ファットの開発スタジオ。クリーンなコードと高いパフォーマンスでモダンWeb・フルスタック・実用AIを提供します。',
      ctaStart: '相談を始める',
      ctaProjects: '実績を見る',
      roleTop: 'Full Stack Developer &',
      roleBottom: 'AI SOLUTIONS BUILDER',
      scrollHint: 'スクロールして探索',
    },
    about: {
      eyebrow: 'プロフィール',
      heading: 'GP DIGITALが選ばれる理由',
      summary:
        'GP DIGITAL創設者のグエン・ファン・ザ・ファットです。洗練されたUIデザイン、堅実な開発技術、実用的なAIを組み合わせて拡張性の高いプロダクトを届けます。',
      stackTitle: 'コア技術スタック',
      ctaWork: '一緒に作る',
      availableBadge: '新規案件を受付中',
    },
    projects: {
      eyebrow: '主要プロジェクト',
      heading: 'これまでに構築したソリューション',
      subheading: '各カードをクリックすると詳細・構成・成果をご覧いただけます。',
      viewDetail: '詳細を見る',
      close: '閉じる',
      highlightsTitle: '主な特徴',
      roleLabel: '担当',
      yearLabel: '年',
      discussProject: '類似案件を相談する',
      templateBadge: 'テンプレート',
      caseStudyBadge: '実案件',
    },
    credentials: {
      eyebrow: '技術領域',
      heading: 'GP DIGITALの品質を支える技術柱',
      timelineEyebrow: '経歴',
      timelineHeading: '成長の軌跡と実務経験',
      itemsLabel: '主要スキル',
    },
    contact: {
      eyebrow: 'お問い合わせ',
      heading: 'まずはお気軽にご相談ください',
      subtitle: 'アイデアやご質問があれば、フォームまたはZalo・お電話よりご連絡ください。',
      phoneLabel: '電話 / Zalo',
      emailLabel: 'メール',
      formToggleOpen: 'メッセージを送る',
      formToggleClose: 'フォームを閉じる',
      firstName: '名',
      lastName: '姓',
      emailPlaceholder: 'you@domain.com',
      phonePlaceholder: '0915 478 788',
      topicLabel: 'ご相談内容',
      topics: ['一般的な相談', 'Web / アプリ開発', 'AI・チャットボット', 'UI/UX・システム設計'],
      messagePlaceholder: 'プロジェクトの概要やご希望のスケジュールをお知らせください...',
      submitBtn: '送信する',
      successTitle: 'メッセージを受け付けました！',
      successDesc: 'GP DIGITALへのお問い合わせありがとうございます。お急ぎの場合はZaloをご利用ください。',
      sendAnother: '別のメッセージを送る',
    },
    footer: {
      bio: 'GP DIGITAL – Build • Code • Innovate. Web・フルスタック・実用AI開発スタジオ。',
      navTitle: 'ナビゲーション',
      contactTitle: '連絡先',
      socialTitle: 'SNS',
      rights: 'All rights reserved.',
      backToTop: 'トップへ戻る',
      cityLabel: 'ホーチミン市',
    },
    ai: {
      buttonLabel: 'AIアシスタント',
      headerTitle: 'ファットのAIアシスタント',
      headerStatus: 'オンライン • 対応可能',
      welcomeTitle: 'ファットについて何でも聞いてください',
      welcomeBody:
        'こんにちは！GP DIGITALのAIアシスタントです。経歴、技術スタック、プロジェクト実績、連絡方法などをお答えします。',
      suggestionsLabel: 'おすすめの質問',
      placeholder: 'スキルやAIプロジェクトについて質問...',
      disclaimer: 'AIの回答は誤りを含む場合があります',
      copy: 'コピー',
      copied: 'コピー済み',
      reset: '新規チャット',
      close: '閉じる',
    },
  },
};
