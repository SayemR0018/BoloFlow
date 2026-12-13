# Phase 0

Scaffold is in place.

- Python package `ml/` with configs, data scripts, `src/{audio,vad,textnorm,asr,cleanup,serving,client}`, `eval/`, `scripts/`, `tests/`, `docs/`.
- `Makefile` at the repo root and in `ml/`.
- `.pre-commit-config.yaml` runs Ruff on `ml/`.
- `.github/workflows/ci.yml` installs Python 3.11 and runs Ruff plus pytest.
- Web studio routes live under `/src/routes` because that is the preview app. It is the dictation desk and the recording tool, not a second research tree.

## Commands

```bash
make -C ml test
make -C ml lint
```

## What passed here

`ml/.venv` is CPython 3.11.2. `pytest`: 25 passed. `ruff check`: clean after format.

## Not done in this phase

Desktop packaging, Docker image build, GPU drivers. There is no NVIDIA device (`nvidia-smi` is absent).
