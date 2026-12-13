# BoloFlow research code

Bangla push-to-talk dictation. This directory is the machine-learning tree. The browser studio is the app at the repo root.

Python 3.11. Core pins: `bnunicodenormalizer==0.1.7`, `pyyaml==6.0.2`. Tests also need `pytest==8.3.5` and `ruff==0.11.12`.

```bash
cd ml
python3.11 -m venv .venv
.venv/bin/pip install -e '.[dev]'
make test
make baseline   # exits 2 until torch and an eval manifest exist
```

Read `docs/plan.md`, then `docs/phase_0.md`, `docs/phase_1.md`, `docs/phase_2.md`. Licenses are in `LICENSES.md`. Do not commit raw audio.

Training extras are in `pyproject.toml` under `[asr]` and were not installed here. There is no GPU in the environment where this tree was written.
