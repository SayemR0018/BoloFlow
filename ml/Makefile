PY ?= $(shell if [ -x .venv/bin/python ]; then echo .venv/bin/python; else echo python3.11; fi)

.PHONY: test lint smoke baseline check-urls

test:
	$(PY) -m pytest -q

lint:
	$(PY) -m ruff check src tests scripts eval data
	$(PY) -m ruff format --check src tests scripts eval data

smoke:
	$(PY) scripts/smoke_train.py

baseline:
	$(PY) scripts/run_baseline.py --config configs/asr/whisper_zeroshot.yaml

check-urls:
	$(PY) data/scripts/download.py --check
