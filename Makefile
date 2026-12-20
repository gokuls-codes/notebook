.PHONY: build-ui build dev-ui dev run

build-ui:
	npm --prefix ui run build

build: build-ui
	go build -o notebook ./cmd

dev-ui:
	npm --prefix ui run dev

dev:
	go tool air

run: build
	./notebook