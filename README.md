# GP DIGITAL — Portfolio của Nguyễn Phan Gia Phát

Website portfolio chính thức của **GP DIGITAL** (*Build • Code • Innovate*), được xây dựng theo kiến trúc **Full Stack modular** bằng React 19, TypeScript, Tailwind CSS v4, Framer Motion và HTML5 Canvas.

## Cấu trúc thư mục

- `public/images/` — Logo **GP DIGITAL** đã tách nền trong suốt (`logo-full.png`, `logo-mark.png`, `logo-icon.png`) cùng ảnh đại diện & banner cho Trợ lý AI.
- `src/data/` — Toàn bộ nội dung cá nhân (`profile.ts`, `projects.ts`, `credentials.ts`, `i18n.ts`, `aiKnowledge.ts`) được tách riêng để chỉnh sửa nhanh.
- `src/components/effects/` — Hiệu ứng động: `CustomCursor`, `StarfieldCanvas`, `HeroCubeGrid`, `DottedGlobe`.
- `src/components/layout/` — `Header` (glass pill nav + chuyển đổi VI/EN/JA + menu di động) & `Footer` (đồng hồ GMT+7).
- `src/components/sections/` — `Hero`, `About` (`1+`, `3+`, `5+`), `Projects` (kèm modal chi tiết), `Credentials` (timeline, đã lược bỏ phần đối tác đồng hành), `Contact` (form + quả địa cầu 3D tương tác).
- `src/components/widgets/` — `FloatingActions` (Zalo, Facebook, AI) & `AiAssistant` (drawer `400×640px`).
- `knowledge/` — Kho tài liệu Markdown (`01-profile.md`, `02-projects.md`, `03-faq-and-process.md`) dùng làm nguồn tri thức cho Qdrant RAG. Bạn có thể thêm file `.md` / `.txt` mới bất kỳ lúc nào.
- `scripts/ingest-qdrant.mjs` — Script không cần cài thêm thư viện để cắt đoạn (chunk), tạo vector (`gemini-embedding-001`, 768 chiều) và nạp lên Qdrant Cloud.
- `api/_lib/rag.ts` & `api/chat.ts` — Serverless API route chạy **Qdrant RAG + Gemini** (tự động fallback mượt về bộ tri thức local nếu chưa gắn key).

## Chạy thử trên máy

```bash
npm install
npm run dev
```

## Kích hoạt Qdrant RAG + Gemini (Tùy chọn)

1. Tạo cụm **Qdrant Cloud Free** tại https://cloud.qdrant.io/ → lấy `QDRANT_URL` và `QDRANT_API_KEY`.
2. Tạo **Gemini API Key** miễn phí tại Google AI Studio → lấy `GEMINI_API_KEY`.
3. Sao chép `.env.example` thành `.env.local` rồi điền các giá trị trên.
4. Kiểm tra cắt đoạn tài liệu trước khi nạp:
   ```bash
   npm run ingest:dry
   ```
5. Nạp dữ liệu vào Qdrant Cloud:
   ```bash
   npm run ingest
   ```
6. Khi deploy lên **Vercel**, vào *Project Settings → Environment Variables* và thêm:
   - `GEMINI_API_KEY`
   - `QDRANT_URL`
   - `QDRANT_API_KEY`
   - `QDRANT_COLLECTION=gp_digital_knowledge`
   - `VITE_ENABLE_AI_API=true`

## Kiểm tra build trước khi deploy

```bash
npm run typecheck
npm run build
```

## Deploy nhanh

- **Vercel:** Push code lên GitHub → Import project trên Vercel → Framework Preset chọn `Vite` → Deploy.
- **Netlify / Cloudflare Pages:** Build command `npm run build`, Output directory `dist`. Đã có sẵn `public/_redirects` và `vercel.json`.
