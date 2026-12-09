#!/usr/bin/env bash

function env-file:read {
	[ -f .env ] || return 0
	sed -n "s/^$1=//p" .env | tail -n 1
}

function env-file:append {
	if [ -s .env ] && [ -n "$(tail -c 1 .env)" ]; then
		echo >> .env
	fi
	echo "$1=$2" >> .env
}

function env-file:write {
	if [ -z "$(env-file:read "$1")" ]; then
		env-file:append "$1" "$2"
		return
	fi
	sed -i "s|^$1=.*|$1=$2|" .env
}
