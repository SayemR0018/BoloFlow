# Phase 1

Data was audited and not downloaded. Text normalization and the rule cleanup have unit tests. The browser recording tool is the studio's Record page. Nothing was committed under `data/raw`.

## Source check (this environment)

`python data/scripts/download.py --check` on 2026-12-13. Audio downloaded: false.

| Source | HTTP | Method |
| --- | --- | --- |
| Mozilla Data Collective, CV 25 bn | 200 | HEAD |
| OpenSLR 53 landing page | 200 | HEAD |
| OpenSLR 53 LICENSE | 200 | HEAD, Content-Length 20133 |
| FLEURS dataset card | 200 | HEAD |
| IndicVoices paper abs/2403.01926 | 200 | HEAD |
| Shrutilipi dataset card | 200 | HEAD |
| Kaggle Bengali.AI competition | 200 | GET (HEAD returns 404) |

## Figures that were actually published

See `LICENSES.md` and `configs/data/sources.yaml`. Hours left null there were not stated for Bengali on the pages read:

- OpenSLR 53: utterances only (~196k). Hours and speakers unknown until `prepare.py` sees files.
- FLEURS `bn_in`: per-language hours not broken out. Paper says about 12 hours per language. HF card says training sets around 10 hours.
- IndicVoices: Bengali-only hours not in the paper HTML. Do not cite a Bengali hour count.

## Preprocess

`audio.preprocess` resamples linearly, mixes to mono, RMS-normalizes (not LUFS), and keeps 1–30 s. `vad.energy` trims silence in tests. Silero is the serving VAD and is not installed. Speaker splits are disjoint (`asr.splits`). Exact duplicate `(speaker, normalized text)` pairs drop. Frozen eval ids and `data/eval/*` paths cannot enter training (`eval.sets`).

Augmentation implemented and tested on short arrays: speed perturbation, SNR mixing, RIR convolution, SpecAugment masks. MUSAN and room impulses were not downloaded.

Quality filter `asr.filter.filter_misaligned` drops rows over a CER threshold. It was tested with a fake predictor. It was not run on a corpus.

## Text

`textnorm.normalize` is strict or lenient. Strict keeps ZWJ/ZWNJ tokens out of `bnunicodenormalizer` 0.1.7, because that library deletes joiners and can return `None` for a lone visarga. Lenient strips joiners, punctuation, and case, and maps digits to Latin.

`cleanup.rules` is the Flow rule baseline: commands, `না না` repair, fillers, stutters, dictionary, number words, punctuation. Injection text is punctuated, not obeyed. `accept_output` falls back when a candidate is too far from the source.

## Custom dictation set

The Record page stores takes in the browser (IndexedDB) after consent, with age band, gender, region, device, and noise. Export is a JSON manifest plus per-clip WAV. The frozen set is defined as 300+ utterances and currently contains zero recordings. It was not invented.

## Commands

```bash
cd ml
.venv/bin/python data/scripts/download.py --check
.venv/bin/python -m pytest -q
# After you have a raw JSONL with speaker, duration, text, audio:
.venv/bin/python data/scripts/prepare.py --input data/raw/inventory.jsonl --output data/manifests
```

OpenSLR file list: `python data/scripts/download.py --print-openslr`. That prints URLs only.

## Not executed

No corpus download, no Silero, no LUFS, no speaker-hour measurement beyond the published figures above.
