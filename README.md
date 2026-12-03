# Khmer Word – Khmer & English student document editor
Mobile-first, Khmer-default, offline PWA. No database, no accounts; documents live in the browser's IndexedDB.

## Run
Windows PowerShell:
    py -m pip install -r requirements.txt
    $env:AI_API_KEY="your_key"
    $env:AI_PROVIDER="gemini"
    py app.py
Open http://localhost:8000 . Deploy over HTTPS (any static host, or app.py behind HTTPS) for PWA install on phones.

## Files
index.html, style.css, app.js (editor, IndexedDB, autosave, backup, docx export), sw.js + manifest.json (PWA),
vendor/docx.js (docx 8.5.0, local), fonts/ (Noto Sans/Serif Khmer, OFL), app.py (optional static Flask server).

## Notes
- Word export is generated in the browser (works offline).
- Select an inserted image to resize it with the size buttons or corner handle, crop its edges, move it by selecting **Move** and tapping a new position, or delete it.
- On a phone, pinch on the document page to zoom the page without enlarging the toolbars.
- On iPhone/iPad, after exporting a PDF or Word file, choose the separate **Share [type] to Telegram** or **Save [type] to File** action. The iOS Share sheet opens from the tap; choose Telegram or **Save to Files** there.
- Bundled Khmer fonts: Noto Sans/Serif Khmer. Khmer OS fonts, Calibri, Aptos are proprietary and not bundled; to add a font, put a .woff2 in fonts/, add @font-face in style.css, an entry in FONTS (app.js) and the file in sw.js.
- Fonts are not embedded in the .docx; other devices need the font installed.
- Test checklist: type the Khmer/English sample, refresh, go offline, export docx/PDF, backup/restore on another browser.

## Deploy to Vercel (students open one link)
1. Upload this folder to a GitHub repo, then vercel.com → Add New → Project → import it. Framework Preset: **Other**; leave Build Command and Output Directory empty. Deploy.
2. Or with the CLI: `npm i -g vercel` then `vercel --prod` inside this folder.
vercel.json sets service-worker headers; .vercelignore keeps the optional Flask files out. Vercel gives HTTPS, so students can "Add to Home Screen" and use it offline.

## AI writing assistant (✨ AI button)
Students need no login. The call goes to `api/ai.js` (Vercel serverless function), so your API key is never exposed. When requested, AI can insert generated images, tables, and flowcharts alongside text at the cursor. Generated content replaces selected text. Image generation uses a separate image model and can have additional usage charges.
In Vercel → Project → Settings → Environment Variables add:
- `AI_API_KEY` – your key (free option: Google AI Studio / Gemini key at aistudio.google.com)
- `AI_PROVIDER` – `gemini` (default), `groq`, `openrouter`, `anthropic` or `openai`
- `AI_MODEL` – optional provider model name
- `AI_RATE_PER_HOUR` – optional per-student limit (default 60)
- `AI_IMAGE_PROVIDER` – `gemini` or `openai` (defaults to `AI_PROVIDER`; set this explicitly if `AI_PROVIDER` is another provider)
- `AI_IMAGE_API_KEY` – optional separate image-provider key; defaults to `AI_API_KEY` when using the same provider, and is required when the image provider differs
- `AI_IMAGE_MODEL` – optional image model name (defaults to `gemini-nano-banana-2.1` or `gpt-image-2.5-flare`)
- `AI_IMAGE_RATE_PER_HOUR` – optional best-effort per-instance, per-IP image limit (default 5)
Then redeploy. Free tiers have their own quotas, so "unlimited" depends on your provider; paid keys are billed to you.
Locally (python http.server) the AI button shows "not connected" – that is expected.
