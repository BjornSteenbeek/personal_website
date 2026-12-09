"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
	document.addEventListener("visibilitychange", onChange);
	return () => document.removeEventListener("visibilitychange", onChange);
}

function isPageVisible() {
	return document.visibilityState === "visible";
}

function isPageVisibleOnServer() {
	return true;
}

export function useIsPageVisible() {
	return useSyncExternalStore(subscribe, isPageVisible, isPageVisibleOnServer);
}
