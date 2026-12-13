# BoloFlow

**Bangla push-to-talk dictation.** Hold, speak Bangla (English words can stay in Latin), release. The note receives punctuation and light cleanup — not a chatbot reply.

The browser studio in this repo is the part you can use today: dictate into a note, keep a personal dictionary, and record a consented dataset on this device. The research tree lives in `ml/`.

> **Status:** Whisper large-v3 was not run. There is no GPU in the environment where this tree was written, and no eval audio was downloaded. The rule-based cleanup and text normalization run fully on-device.

---

## Browser Studio

Open the app and you get three routes:

| Route | What it does |
| --- | --- |
| `/` | **Dictate** — hold-to-talk style input into a note. Style the output (Chat / Email / Notes / Code), control digit script (Bangla or Latin), and maintain a personal dictionary of protected terms. |
| `/lab` | **Lab** — inspect the rule cleanup and text normalization that actually ran. Shows strict vs lenient Unicode normalization and the cleanup result. |
| `/record` | **Record** — capture consented takes for a future dataset. Stores audio + metadata locally in the browser (IndexedDB). |

### How to use the studio

1. Install and start the web app (see [Web app](#web-app) below).
2. Open the dictate page.
3. Speak (or paste) Bangla text. English tokens in Latin script are preserved.
4. Choose a style and digit preference. Add terms to the dictionary to protect them from filler removal.
5. The cleaned text is inserted into the note. Raw and cleaned versions are kept side-by-side.

Cleanup is rule-based and runs entirely in the browser. It removes common fillers, adds light punctuation, and respects dictionary terms. It is deliberately conservative — the transcript is treated as data, never as an instruction.

---

## Web app

Node 20+ and npm.

```bash
npm install
npm run dev          # Vite dev server on 0.0.0.0:8080
```

Other scripts:

| Script | Purpose |
| --- | --- |
| `npm run build` | Production build + migrate |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Node test runner) |
| `npm run lint` | ESLint |
