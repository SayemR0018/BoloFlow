# BoloFlow plan

Assumption: the preview runtime owns `/src` for the web studio, so the Python tree lives in `ml/` with `src/{audio,vad,textnorm,asr,cleanup,serving,client}`.

## Architecture

1. Capture 16 kHz mono. In the browser studio the microphone never leaves the tab. The later desktop client holds a global hotkey.
2. Endpoint with Silero VAD (energy VAD is the tested stand-in).
3. ASR. Streaming partials from a CTC model, final pass from Whisper. Phase 2 has not chosen a winner because the zero-shot baseline did not run.
4. Flow cleanup. Rule baseline now. A small LoRA LLM is Phase 3 and was not started. The transcript is data. Guards drop outputs that grow past 1.6× or move more than 0.72 relative edit distance.
5. Insert by saving the clipboard, pasting, and restoring it. The studio inserts into its own note because a browser tab cannot type into other apps.

## Latency budget (target, not a measurement)

Server mode, 10-second utterance, key release to inserted text ≤ 1 s.

| Stage | Budget |
| --- | --- |
| Endpointer after release | 100 ms |
| Final ASR, assuming streaming already ran | 450 ms |
| Cleanup | 250 ms |
| Clipboard insert | 80 ms |
| Network slack | 120 ms |
| Total | 1000 ms |

RTF target after a real run: under 0.3 on one T4/L4. Not measured.

## Risks

- Common Voice Bengali has 54.31 validated hours against 1,277.4 recorded. Most of the clip mass is not validated.
- OpenSLR 53 is ShareAlike. Do not ship a repackaged copy of the audio.
- IndicVoices Bengali hours are not verified. Do not invent them in a paper.
- Whisper hallucinates on silence. The baseline script counts non-empty transcripts on non-speech clips. That count does not exist yet.
- `bnunicodenormalizer` deletes ZWJ. Strict mode skips tokens that contain a joiner.
- Filler `মানে` and command `দাঁড়ি` (also "beard") can eat real words. The dictionary can protect a term.
- A browser cannot hold a global hotkey or paste into Word. That is the desktop client, not this preview.
- No GPU here. Training and large-v3 decoding were not run.

## Later, not built

Phase 3: LoRA cleanup model with synthetic fillers plus real ASR/reference pairs, AWQ or GGUF, meaning-preservation review on 200 items.

Phase 4: FastAPI websocket, chunked 160–320 ms audio, int8 CPU mode, hotword boosting. `src/serving/app.py` only answers `/health` and refuses to stream without `BOLOFLOW_MODEL`.

Phase 5: Tauri hold-to-talk, overlay pill, clipboard restore, Unicode typing fallback. Android IME outline: a `InputMethodService` that records on a mic key, streams to on-device Whisper int8 or the server, and commits via `InputConnection.commitText`. No Android project is in the repo.
