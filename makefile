SHELL := /bin/bash

APP_NAME := dvsk-client
# default staging
SERVER := gsw-staging

ARCHIVE_DIR := projects/archived

env:
	scp ${SERVER}:projects/${APP_NAME}/.env .env

build: env
	@yarn install
	@yarn build

zip: build
	@echo "git: $(shell git branch --show-current) - $(shell git rev-parse HEAD)" | tee version.txt
	@echo "build: $(shell date)" | tee -a version.txt
	@zip -r ${APP_NAME}.zip .next public version.txt package.json yarn.lock
	@rm version.txt

publish: zip
	@scp ${APP_NAME}.zip ${SERVER}:${ARCHIVE_DIR}
	@rm ${APP_NAME}.zip
	@ssh ${SERVER} 'sh projects/deploy.sh ${APP_NAME}'