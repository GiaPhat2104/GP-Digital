/**
 * Serverless API Route for Vercel / Node.js deployment.
 * Supports 3 automatic tiers:
 *   1. Full Qdrant RAG (`mode: "rag"`) when GEMINI_API_KEY + QDRANT_URL + QDRANT_API_KEY are set.
 *   2. Direct Gemini (`mode: "direct"`) when only GEMINI_API_KEY is set.
 *   3. Graceful fallback (`fallback: true`) so the frontend uses its built-in local knowledge base.
 */
import { embedQuery, generateGroundedAnswer, searchQdrant, type ChatSource } from './_lib/rag';

interface ChatPayload {
  message?: string;
  lang?: 'vi' | 'en' | 'ja';
}

export default async function handler(
  req: { method?: string; body?: ChatPayload },
  res: { status: (code: number) => { json: (body: unknown) => void } },
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const userMessage = req.body?.message?.trim();
  const lang = req.body?.lang ?? 'vi';
  if (!userMessage) {
    return res.status(400).json({ error: 'Missing message' });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!geminiKey) {
    return res.status(200).json({ fallback: true });
  }

  const qdrantUrl = process.env.QDRANT_URL?.trim();
  const qdrantKey = process.env.QDRANT_API_KEY?.trim();
  const collection = process.env.QDRANT_COLLECTION?.trim() || 'gp_digital_knowledge';

  try {
    let chunks = [] as Awaited<ReturnType<typeof searchQdrant>>;
    let mode: 'rag' | 'direct' = 'direct';

    if (qdrantUrl && qdrantKey) {
      const vector = await embedQuery(userMessage, geminiKey);
      if (vector) {
        chunks = await searchQdrant(vector, qdrantUrl, qdrantKey, collection, 4);
        if (chunks.length > 0) {
          mode = 'rag';
        }
      }
    }

    const reply = await generateGroundedAnswer(userMessage, lang, geminiKey, chunks);
    if (!reply) {
      return res.status(200).json({ fallback: true });
    }

    const sources: ChatSource[] = chunks.map((c) => ({
      title: c.title,
      source: c.source,
      score: c.score,
    }));

    return res.status(200).json({
      reply,
      sources,
      mode,
      fallback: false,
    });
  } catch {
    return res.status(200).json({ fallback: true });
  }
}
