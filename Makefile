.PHONY: all build serve dev clean

all:
	@$(MAKE) build && $(MAKE) serve

build:
	@python3 scripts/build.py

serve:
	@python3 -m http.server 8000

dev: all

clean:
	@rm -rf __pycache__
