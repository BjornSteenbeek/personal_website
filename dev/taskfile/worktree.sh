#!/usr/bin/env bash

function worktree:is-main-checkout {
	local git_directory
	git_directory=$(git rev-parse --absolute-git-dir 2>/dev/null) || return 0
	local common_directory
	common_directory=$(cd "$(git rev-parse --git-common-dir)" && pwd -P)
	[ "$(cd "$git_directory" && pwd -P)" = "$common_directory" ]
}

function slug:from {
	echo "$1" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-+//; s/-+$//'
}

function worktree:slug {
	slug:from "$(basename "$PWD")"
}

function worktree:alias-hostname {
	local alias
	alias=$(env-file:read WORKTREE_ALIAS)
	if [ -z "$alias" ]; then
		return
	fi
	echo "$(slug:from "$alias").bjornsteenbeek.localhost"
}

function worktree:host-rule {
	if [ -z "$APP_ALIAS_HOSTNAME" ]; then
		echo "Host(\`$APP_HOSTNAME\`)"
		return
	fi
	echo "Host(\`$APP_HOSTNAME\`) || Host(\`$APP_ALIAS_HOSTNAME\`)"
}

function worktree:project-name {
	if worktree:is-main-checkout; then
		echo "personal-site"
		return
	fi
	echo "personal-site-$(worktree:slug)"
}

function worktree:hostname {
	if worktree:is-main-checkout; then
		echo "bjornsteenbeek.local"
		return
	fi
	echo "$(worktree:slug).bjornsteenbeek.localhost"
}

function worktree:other-paths {
	local own_path
	own_path=$(git rev-parse --show-toplevel 2>/dev/null) || return 0
	git worktree list --porcelain | sed -n 's/^worktree //p' | grep -vxF "$own_path" || true
}
