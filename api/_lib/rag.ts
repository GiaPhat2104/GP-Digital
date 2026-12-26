export interface RetrievedChunk {
  title: string;
  source: string;
  text: string;
  score: number;
}

export interface ChatSource {
  title: string;
  source: string;
  score: number;
}

const EMBED_MODEL = 'gemini-embedding-001';
const CHAT_MODEL = 'gemini-2.0-flash';
const VECTOR_SIZE = 768;

export async function embedQuery(query: string, geminiKey: string): Promise<number[] | null> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${EMBED_MODEL}:embedContent?key=${geminiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: `models/${EMBED_MODEL}`,
      outputDimensionality: VECTOR_SIZE,
      taskType: 'RETRIEVAL_QUERY',
      content: { parts: [{ text: query }] },
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { embedding?: { values?: number[] } };
  const values = data.embedding?.values;
  if (!Array.isArray(values) || values.length !== VECTOR_SIZE) return null;
  return values;
}

export async function searchQdrant(
  vector: number[],
  qdrantUrl: string,
  qdrantKey: string,
  collection: string,
  limit = 4,
): Promise<RetrievedChunk[]> {
  const base = qdrantUrl.replace(/\/+$/, '');
  const res = await fetch(`${base}/collections/${collection}/points/search`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': qdrantKey,
    },
    body: JSON.stringify({
      vector,
      limit,
      with_payload: true,
      score_threshold: 0.42,
    }),
  });

  if (!res.ok) return [];
  const data = (await res.json()) as {
    result?: Array<{
      score?: number;
      payload?: { title?: string; source?: string; text?: string };
    }>;
  };

  return (data.result ?? [])
    .filter((item) => Boolean(item.payload?.text))
    .map((item) => ({
      title: item.payload?.title ?? 'Tài liệu GP DIGITAL',
      source: item.payload?.source ?? 'knowledge',
      text: item.payload?.text ?? '',
      score: Math.round((item.score ?? 0) * 100) / 100,
    }));
}

export async function generateGroundedAnswer(
  userMessage: string,
  lang: 'vi' | 'en' | 'ja',
  geminiKey: string,
  contextChunks: RetrievedChunk[],
): Promise<string | null> {
  const langLabel =
    lang === 'en' ? 'English' : lang === 'ja' ? 'Japanese (日本語)' : 'Vietnamese (Tiếng Việt)';

  const baseIdentity = `Bạn là trợ lý AI chính thức của GP DIGITAL — thương hiệu cá nhân của Nguyễn Phan Gia Phát (Full Stack Developer & AI Solutions Builder tại TP. Hồ Chí Minh).
- Thông tin cố định: 1+ năm kinh nghiệm, 3+ dự án hoàn thành, 5+ khách hàng & đối tác.
- Liên hệ chính thức: Hotline/Zalo 0915 478 788 (https://zalo.me/0915478788), Email phatgia210406@gmail.com.
- Trả lời ngắn gọn, thân thiện, chuyên nghiệp, dùng định dạng **in đậm** cho ý quan trọng.
- Luôn trả lời bằng ngôn ngữ: ${langLabel}.`;

  const systemText =
    contextChunks.length > 0
      ? `${baseIdentity}

Dưới đây là ngữ cảnh trích xuất từ Qdrant Vector Database (RAG) liên quan đến câu hỏi. Hãy ưu tiên bám sát dữ liệu này và tuyệt đối không bịa thông tin ngoài ngữ cảnh:

${contextChunks.map((c, idx) => `[Nguồn ${idx + 1}: ${c.title} (${c.source})]\n${c.text}`).join('\n\n')}`
      : baseIdentity;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${CHAT_MODEL}:generateContent?key=${geminiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemText }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }],
      generationConfig: { temperature: 0.45, maxOutputTokens: 480 },
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}
