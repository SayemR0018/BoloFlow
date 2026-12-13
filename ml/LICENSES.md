# Licenses

Audited 2026-12-13. No third-party audio was downloaded or committed. Hour counts below are copied from the cited page, not measured on disk. `null` in `configs/data/sources.yaml` means the Bangla-specific figure was not stated on the pages that were read.

| Piece | License | Role | Notes |
| --- | --- | --- | --- |
| BoloFlow code in this repo | MIT | product | `ml/pyproject.toml` |
| Mozilla Common Voice Scripted Speech 25.0, Bengali | CC0-1.0 | train, frozen test split | Datasheet forbids identifying speakers and forbids re-hosting. 1,277.4 h recorded, 54.31 h validated, 23,007 speakers, 1,052,126 clips. https://datacollective.mozillafoundation.org/datasets/cmn3ipo8b00ejmi079e8upl2k |
| OpenSLR 53 | CC BY-SA 4.0 | train | Copyright 2016–2018 Google. ~196k utterances. Hours and speaker count are not on the landing page. ShareAlike applies if the audio is redistributed. https://www.openslr.org/53/ |
| Google FLEURS `bn_in` | CC BY 4.0 | frozen test | https://huggingface.co/datasets/google/fleurs . About 12 h per language in the paper; HF card says training sets are around 10 h. `bn_in` hours and speaker count were not listed separately. Sentence splits 1509 / 150 / 350. |
| AI4Bharat IndicVoices | CC BY 4.0 | train | License as stated on the ModelScope dataset page. ACL 2024 paper: 7,348 h and 16,237 speakers over 22 languages, 1,639 h transcribed, median 73 h per language. Bengali-only hours were not in the paper HTML that was read. A later blurb (23 Dec 2025) cites 23.7k h / 11.2k transcribed for the collection, still not Bengali-only. |
| AI4Bharat Shrutilipi, Bengali | CC BY 4.0 | train | https://huggingface.co/datasets/ai4bharat/Shrutilipi . Table 2 of Bhogale et al. 2022 reports bn as 0.44K hours and 0.34M sentences. Not converted to a fake integer. |
| Bengali.AI OOD-Speech | CC BY 4.0 on the Kaggle data page | train | Paper abstract: 1,177.94 h, 22,645 speakers, 23.03 h test. Kaggle page rounds to about 1,200 h and about 20 h. Do not redistribute the hidden test set. https://www.kaggle.com/competitions/bengaliai-speech |
| `bnunicodenormalizer` 0.1.7 | MIT | text | Runtime dependency. https://pypi.org/project/bnunicodenormalizer/ |
| OpenAI Whisper large-v3 and large-v3-turbo | MIT (weights often Apache-2.0; check the model card before training) | baseline, not downloaded | https://github.com/openai/whisper |
| Silero VAD | MIT | planned VAD | Not installed here. Energy VAD is the tested fallback. |
| MUSAN, OpenSLR 28 RIRs | confirm the LICENSE file before use | augmentation only | Not downloaded. |

Models and datasets are not redistributed by this repository.
