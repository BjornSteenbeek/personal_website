#!/usr/bin/env bash

function ports:claimed-by-other-worktrees {
	worktree:other-paths | while read -r worktree_path; do
		sed -nE 's/^(APP|POSTGRES)_HOST_PORT=//p' "$worktree_path/.env" 2>/dev/null || true
	done
}

function ports:is-listening {
	(echo > "/dev/tcp/127.0.0.1/$1") 2>/dev/null
}

function ports:is-free {
	local port=$1
	local claimed_ports=$2
	if ports:is-listening "$port"; then
		return 1
	fi
	! grep -qxF "$port" <<< "$claimed_ports"
}

function ports:first-free-from {
	local port=$1
	local claimed_ports
	claimed_ports=$(ports:claimed-by-other-worktrees)
	while ! ports:is-free "$port" "$claimed_ports"; do
		port=$((port + 1))
	done
	echo "$port"
}

function ports:ensure {
	local name=$1
	local first_port=$2
	if [ -n "${!name}" ]; then
		return
	fi
	local saved_port
	saved_port=$(env-file:read "$name")
	if [ -n "$saved_port" ]; then
		export "$name=$saved_port"
		return
	fi
	local free_port
	free_port=$(ports:first-free-from "$first_port")
	env-file:append "$name" "$free_port"
	export "$name=$free_port"
	echo -e "Saved ${YELLOW}$name=$free_port${RESET} in .env." >&2
}
