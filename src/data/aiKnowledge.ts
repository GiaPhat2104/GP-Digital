import type { Language, QuickPrompt } from '../types/portfolio';
import { PROFILE, STATS, TECH_STACK } from './profile';
import { PROJECTS } from './projects';

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'qp-1',
    index: '01',
    text: {
      vi: 'Công nghệ chính của Phát là gì?',
      en: "What is Phat's core tech stack?",
      ja: 'ファットの主要技術は何ですか？',
    },
  },
  {
    id: 'qp-2',
    index: '02',
    text: {
      vi: 'Giới thiệu các dự án nổi bật của GP DIGITAL',
      en: 'Tell me about GP DIGITAL featured projects',
      ja: 'GP DIGITALの主要プロジェクトを紹介して',
    },
  },
  {
    id: 'qp-3',
    index: '03',
    text: {
      vi: 'Kinh nghiệm & năng lực hiện tại của Phát?',
      en: "What is Phat's experience and strengths?",
      ja: '現在の経験と強みは何ですか？',
    },
  },
  {
    id: 'qp-4',
    index: '04',
    text: {
      vi: 'Cách liên hệ trực tiếp với Phát?',
      en: 'How can I contact Phat directly?',
      ja: '直接連絡する方法は？',
    },
  },
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

export function generateLocalAiReply(rawMessage: string, lang: Language): string {
  const q = normalize(rawMessage);

  const isGreeting =
    /\b(xin chao|chao|hello|hi|hey|alo|konnichiwa|こんにちは)\b/.test(q) && q.length < 35;
  const isContact =
    /(lien he|contact|sdt|so dien thoai|phone|hotline|zalo|email|mail|facebook|fb|linkedin|goi|tu van|bao gia|thue|hire|連絡|電話)/.test(
      q,
    );
  const isProjects =
    /(du an|project|san pham|portfolio|lam duoc gi|demo|template|case study|showcase|ai assistant|commerce|dashboard|実績|プロジェクト)/.test(
      q,
    );
  const isStack =
    /(cong nghe|tech|stack|skill|ky nang|ngon ngu|framework|react|next|python|node|tailwind|typescript|ai|llm|docker|database|技術|スキル)/.test(
      q,
    );
  const isExp =
    /(kinh nghiem|experience|nam|bao lau|khach hang|doi tac|hoc van|nang luc|profile|gioi thieu|ai la|who|about|経歴|経験)/.test(
      q,
    );
  const isPrice =
    /(gia|chi phi|bao gia|price|cost|budget|phi|tien|bao nhieu|見積|料金)/.test(q);

  if (isGreeting) {
    if (lang === 'en') {
      return `Hello! 👋 I'm the **GP DIGITAL** AI Assistant for **${PROFILE.fullName}**.\n\nI can share details about Phat's **tech stack** (React, Next.js, TypeScript, Node.js, Python, AI Agents), **${STATS[1].value}+ completed projects**, and how to reach him quickly:\n- **Hotline / Zalo:** ${PROFILE.phoneDisplay}\n- **Email:** ${PROFILE.email}\n\nWhat would you like to explore?`;
    }
    if (lang === 'ja') {
      return `こんにちは！👋 **GP DIGITAL**（${PROFILE.fullName}）のAIアシスタントです。\n\n技術スタック、**${STATS[1].value}+**の完了プロジェクト、連絡先などについてお答えできます。\n- **電話 / Zalo:** ${PROFILE.phoneDisplay}\n- **メール:** ${PROFILE.email}`;
    }
    return `Xin chào! 👋 Mình là trợ lý AI của **${PROFILE.fullName}** (**GP DIGITAL**).\n\nMình có thể giới thiệu nhanh về **công nghệ cốt lõi**, **${STATS[1].value}+ dự án hoàn thành**, **${STATS[0].value}+ năm kinh nghiệm**, hoặc giúp bạn kết nối trực tiếp với Phát:\n- **Hotline / Zalo:** ${PROFILE.phoneDisplay}\n- **Email:** ${PROFILE.email}\n\nBạn muốn tìm hiểu phần nào trước?`;
  }

  if (isContact) {
    if (lang === 'en') {
      return `You can reach **${PROFILE.fullName}** (**GP DIGITAL**) directly through:\n- **Hotline / Zalo:** ${PROFILE.phoneDisplay} (fastest response)\n- **Email:** ${PROFILE.email}\n- **LinkedIn:** Available in the footer & hero icons\n- **Facebook:** Available via the contact icon bar\n\nFeel free to click the **Zalo** button at the bottom-right corner or use the **Contact** form on this page!`;
    }
    if (lang === 'ja') {
      return `**${PROFILE.fullName}**（**GP DIGITAL**）への直接連絡先はこちらです：\n- **電話 / Zalo:** ${PROFILE.phoneDisplay}\n- **メール:** ${PROFILE.email}\n- **SNS:** LinkedIn / Facebook（ページ内アイコンからアクセス可能）`;
    }
    return `Bạn có thể liên hệ trực tiếp với **${PROFILE.fullName}** (**GP DIGITAL**) qua các kênh sau:\n- **Hotline / Zalo:** ${PROFILE.phoneDisplay} *(phản hồi nhanh nhất)*\n- **Email:** ${PROFILE.email}\n- **Facebook & LinkedIn:** Có nút truy cập nhanh ở phần Hero và Footer\n\nBạn cũng có thể bấm nút **Zalo** góc dưới bên phải hoặc gửi lời nhắn tại mục **Liên hệ** trên trang nhé!`;
  }

  if (isPrice) {
    if (lang === 'en') {
      return `Project investment depends on scope, features, and timeline (landing pages, full-stack web apps, or AI chatbots). For an accurate quote within 24 hours, share a brief overview via:\n- **Zalo / Hotline:** ${PROFILE.phoneDisplay}\n- **Email:** ${PROFILE.email}`;
    }
    if (lang === 'ja') {
      return `料金は要件・機能・スケジュール（LP、フルスタックWeb、AIチャットボット等）により異なります。お気軽に以下までご相談ください：\n- **Zalo / 電話:** ${PROFILE.phoneDisplay}\n- **メール:** ${PROFILE.email}`;
    }
    return `Chi phí triển khai sẽ phụ thuộc vào quy mô tính năng (landing page thương hiệu, website Full Stack hay tích hợp trợ lý AI). Để nhận **tư vấn & báo giá chi tiết**, bạn chỉ cần gửi mô tả ngắn qua:\n- **Zalo / Hotline:** ${PROFILE.phoneDisplay}\n- **Email:** ${PROFILE.email}`;
  }

  if (isProjects) {
    const list = PROJECTS.slice(0, 4)
      .map((p, i) => `${i + 1}. **${p.title}** (${p.metricValue}) – ${p.shortDesc[lang]}`)
      .join('\n');
    if (lang === 'en') {
      return `Here are **GP DIGITAL**'s featured projects:\n${list}\n\nClick any card in the **Featured Projects** section to inspect highlights and architecture!`;
    }
    if (lang === 'ja') {
      return `**GP DIGITAL**の主なプロジェクトはこちらです：\n${list}\n\n詳しくは「主要プロジェクト」セクションの各カードをクリックしてください。`;
    }
    return `Dưới đây là các dự án tiêu biểu của **GP DIGITAL**:\n${list}\n\nBạn có thể kéo xuống mục **Dự án nổi bật** và bấm vào từng thẻ để xem chi tiết điểm nổi bật & công nghệ sử dụng!`;
  }

  if (isStack) {
    const stackLine = TECH_STACK.join(', ');
    if (lang === 'en') {
      return `**GP DIGITAL** focuses on modern, production-ready technologies:\n- **Core Stack:** ${stackLine}\n- **Strengths:** Clean TypeScript architecture, smooth 60FPS UI animations, responsive dark-tech design, SEO & fast deployment on Vercel/Netlify/Cloudflare.`;
    }
    if (lang === 'ja') {
      return `**GP DIGITAL**の主要技術スタック：\n- **技術:** ${stackLine}\n- **強み:** TypeScriptによる堅牢な設計、滑らかなアニメーション、SEO対策、Vercel/Netlifyへの高速デプロイ。`;
    }
    return `Năng lực công nghệ cốt lõi của **Nguyễn Phan Gia Phát** (**GP DIGITAL**) gồm:\n- **Công nghệ chính:** ${stackLine}\n- **Điểm mạnh:** Code tách module sạch sẽ dễ bảo trì, giao diện hiện đại tối ưu chuyển đổi, hiệu ứng mượt 60 FPS và sẵn sàng deploy chuẩn lên Vercel / Netlify / Cloudflare.`;
  }

  if (isExp) {
    if (lang === 'en') {
      return `**${PROFILE.fullName}** is the founder of **GP DIGITAL** (*${PROFILE.tagline}*), based in Ho Chi Minh City.\n- **${STATS[0].value}${STATS[0].suffix}** years of experience\n- **${STATS[1].value}${STATS[1].suffix}** completed projects\n- **${STATS[2].value}${STATS[2].suffix}** clients & partners\n\nFocus areas: Modern Web Engineering, Full Stack Development, and Practical AI Assistants.`;
    }
    if (lang === 'ja') {
      return `**${PROFILE.fullName}**はホーチミン市を拠点とする **GP DIGITAL** の創設者です。\n- **実務経験:** ${STATS[0].value}${STATS[0].suffix}年\n- **完了プロジェクト:** ${STATS[1].value}${STATS[1].suffix}件\n- **クライアント・取引先:** ${STATS[2].value}${STATS[2].suffix}社以上`;
    }
    return `**${PROFILE.fullName}** là người sáng lập **GP DIGITAL** (*${PROFILE.tagline}*), hoạt động tại TP. Hồ Chí Minh:\n- **${STATS[0].value}${STATS[0].suffix}** năm kinh nghiệm thực chiến\n- **${STATS[1].value}${STATS[1].suffix}** dự án hoàn thành\n- **${STATS[2].value}${STATS[2].suffix}** khách hàng & đối tác đã đồng hành\n\nĐịnh hướng chính là xây dựng **Website hiện đại**, **hệ thống Full Stack** và **giải pháp AI tự động hóa** giúp tối ưu hiệu quả thực tế.`;
  }

  if (lang === 'en') {
    return `Thanks for your question! Regarding **GP DIGITAL** (**${PROFILE.fullName}**), I can help you with:\n- Core tech stack & skills\n- Featured Web & AI projects\n- Experience (**1+** year, **3+** projects, **5+** clients)\n- Direct contact (**${PROFILE.phoneDisplay}** / **${PROFILE.email}**)\n\nTry asking one of the topics above or reach out directly via Zalo!`;
  }
  if (lang === 'ja') {
    return `ご質問ありがとうございます！**GP DIGITAL**（**${PROFILE.fullName}**）について、技術スタック・プロジェクト実績・経験・連絡先（**${PROFILE.phoneDisplay}** / **${PROFILE.email}**）をお答えできます。`;
  }
  return `Cảm ơn bạn đã đặt câu hỏi! Với **GP DIGITAL** (**${PROFILE.fullName}**), mình có thể hỗ trợ nhanh về:\n- **Công nghệ cốt lõi** & quy trình làm web\n- **Dự án nổi bật** (Web Full Stack, AI Chatbot, Dashboard)\n- **Kinh nghiệm thực chiến** (**1+** năm kinh nghiệm, **3+** dự án, **5+** khách hàng)\n- **Liên hệ trực tiếp:** ${PROFILE.phoneDisplay} (Zalo) hoặc ${PROFILE.email}\n\nBạn có thể hỏi cụ thể hơn để mình trả lời chi tiết nhé!`;
}
