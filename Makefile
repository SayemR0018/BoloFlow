.PHONY: test test-py lint-py smoke baseline

test: test-py

test-py:
	$(MAKE) -C ml test

lint-py:
	$(MAKE) -C ml lint

smoke:
	$(MAKE) -C ml smoke

baseline:
	$(MAKE) -C ml baseline
