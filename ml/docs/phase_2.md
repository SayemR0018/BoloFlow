# Phase 2

The zero-shot Whisper baseline was not executed. No WER, CER, hallucination rate, or RTF is reported, because none was computed.

## What ran

`python scripts/run_baseline.py --config configs/asr/whisper_zeroshot.yaml` exited 2. Report `outputs/baseline_report.json`:

- executed: false
- metrics: null
- python: 3.11.2
- torch: null
- transformers: null
- gpu: false
- reason: torch and transformers are not installed, so Whisper was not loaded.

`python scripts/smoke_train.py` did run. It is not a speech model. Fifty synthetic regression samples, 30 steps, seed 42, pure Python because torch is absent:

- loss_start: 0.16618234704813153
- loss_end: 0.023397563346044762
- whisper_loaded: false

`train_whisper.py` and `train_ctc.py` exit 2 without CUDA. They were not started. Fine-tuning has not begun.

## What the baseline will measure, once

For `openai/whisper-large-v3` and `openai/whisper-large-v3-turbo`, on the five frozen sets, strict and lenient WER and CER, hallucination rate on 50 non-speech clips, RTF, and a 1000-draw bootstrap interval (`asr.metrics.bootstrap_ci`). MLflow is the tracker named in the configs.

A faster-whisper repo is pinned only for large-v3: `Systran/faster-whisper-large-v3`. A turbo CT2 repo id is not invented in the config. Confirm one on Hugging Face before downloading it.

## One 24 GB GPU

```bash
cd ml
python3.11 -m venv .venv
source .venv/bin/activate
pip install -e '.[asr]'
# Accept each dataset's terms first. Do not commit the audio.
python data/scripts/download.py --print-openslr
# huggingface-cli download / datasets load for FLEURS bn_in test only.
python scripts/run_baseline.py --config configs/asr/whisper_zeroshot.yaml --manifest data/eval/fleurs_bn_test.jsonl
```

The script still refuses to decode until a manifest exists, and this copy returns before loading weights if CUDA is missing. Wire `--decode` only after the manifest schema is reviewed. Do not paste a CPU large-v3 number into the table as if it were the T4/L4 baseline.

Training, after the baseline is written down:

```bash
python scripts/train_whisper.py \
  --config configs/asr/whisper_lora.yaml \
  --train data/manifests/train.jsonl \
  --dev data/manifests/dev.jsonl
```

Same pattern for `configs/asr/whisper_full.yaml` and `scripts/train_ctc.py --config configs/asr/xlsr_ctc.yaml --train data/manifests/train.jsonl --vocab-size 2000`. Ablations already named in the configs: data source, augmentation, vocab 1k/2k/4k, LoRA versus full, KenLM left null until a model exists.

## Decision

No accuracy or latency comparison of model A versus model B. There is no evidence yet, so there is no recommendation.
