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
| `npm run format` | Prettier |

The app is a TanStack Start + Vite + React 19 project. Authentication and a database are present in the scaffold but not required for the core dictation loop; the note and dictionary live in local state / browser storage.

---

## ML research tree (`ml/`)

Python 3.11. The package is structured for the planned pipeline (audio → VAD → ASR → cleanup) but only the text-normalization and rule-cleanup pieces are fully implemented and tested.

### Setup

```bash
cd ml
python3.11 -m venv .venv
source .venv/bin/activate
pip install -e '.[dev]'   # requires a complete pyproject.toml; see note below
# or, for the currently tested subset:
pip install bnunicodenormalizer==0.1.7 pyyaml==6.0.2 pytest==8.3.5 ruff==0.11.12
```

### Commands

```bash
make -C ml test          # pytest
make -C ml lint          # ruff check + format
make -C ml smoke         # smoke train script (exits early without torch)
make -C ml baseline      # zero-shot baseline (exits 2 until torch + eval manifest exist)
```

### What is implemented

- **Text normalization** (`ml/src/textnorm`) — Bangla Unicode normalization with strict (preserves ZWJ) and lenient modes, digit mapping.
- **Rule cleanup** (`ml/src/cleanup`) — filler removal, light punctuation, length/edit-distance guards. Mirrored in the browser.
- **Energy VAD** stand-in (`ml/src/vad`).
- **ASR scaffolding** (`ml/src/asr`) — splits, filtering, metrics, seed. Training scripts exist but were not executed.
- **Serving stub** (`ml/src/serving/app.py`) — `/health` only; refuses to stream without `BOLOFLOW_MODEL`.

### What is not done

- No GPU, no PyTorch installed in the environment that produced this tree.
- Whisper large-v3 / large-v3-turbo was not decoded.
- No eval audio was downloaded (Common Voice, OpenSLR 53, FLEURS, IndicVoices, Shrutilipi, Bengali.AI OOD-Speech are documented in `ml/LICENSES.md` but not present on disk).
- Phase 3 (LoRA cleanup), Phase 4 (FastAPI websocket serving), and Phase 5 (desktop / Android clients) are planned only. See `ml/docs/plan.md`, `phase_0.md`, `phase_1.md`, `phase_2.md`.

Do **not** commit raw audio. The `.gitignore` already excludes `ml/data/raw/`, `ml/data/prepared/`, manifests, and outputs.

---

## Project layout

```
.
├── src/                  # Browser studio (TanStack Start)
│   ├── routes/           # /, /lab, /record
│   ├── components/boloflow/
│   └── lib/boloflow/     # cleanup, textnorm, store, local DB
├── ml/                   # Research tree
│   ├── src/              # audio, vad, textnorm, asr, cleanup, serving, client
│   ├── tests/
│   ├── docs/             # plan + phase notes
│   ├── configs/
│   ├── scripts/
│   └── LICENSES.md
├── public/
├── migrations/
└── .github/workflows/ci.yml   # Python 3.11 + ruff + pytest on ml/
```

---

## How to use (summary)

**Just want to dictate?**

```bash
npm install
npm run dev
# open http://localhost:8080
```

Speak into the note. Toggle style and digits. Add dictionary terms. Everything stays in the browser.

**Want to run the research tests?**

```bash
cd ml
python3.11 -m venv .venv && source .venv/bin/activate
pip install bnunicodenormalizer==0.1.7 pyyaml==6.0.2 pytest==8.3.5 ruff==0.11.12
make test
```

**Want to train or evaluate?**

Read `ml/docs/phase_2.md`. You need a GPU (24 GB recommended for large-v3), the eval manifests, and the optional `[asr]` extras from `pyproject.toml`. Those steps were not executed in this tree.

---

## Licenses

BoloFlow code is MIT. Dataset and model licenses are audited in `ml/LICENSES.md`. No third-party audio is redistributed by this repository.
