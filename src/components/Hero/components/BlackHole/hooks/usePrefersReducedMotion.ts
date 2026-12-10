"use client";

import { useSyncExternalStore } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function canMatchMedia() {
	return typeof window.matchMedia === "function";
}

function subscribe(onChange: () => void) {
	if (!canMatchMedia()) {
		return () => {};
	}
	const reducedMotion = window.matchMedia(reducedMotionQuery);
	reducedMotion.addEventListener("change", onChange);
	return () => reducedMotion.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
	return canMatchMedia() && window.matchMedia(reducedMotionQuery).matches;
}

function prefersReducedMotionOnServer() {
	return false;
}

export function usePrefersReducedMotion() {
	return useSyncExternalStore(
		subscribe,
		prefersReducedMotion,
		prefersReducedMotionOnServer,
	);
}
