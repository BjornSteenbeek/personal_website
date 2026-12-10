"use client";

import { useEffect, useEffectEvent } from "react";

export function useEscapeKey(isListening: boolean, onEscape: () => void) {
	const reactToEscape = useEffectEvent(onEscape);

	useEffect(() => {
		if (!isListening) {
			return;
		}
		function escapeOnKey(event: KeyboardEvent) {
			if (event.key === "Escape") {
				reactToEscape();
			}
		}
		document.addEventListener("keydown", escapeOnKey);
		return () => document.removeEventListener("keydown", escapeOnKey);
	}, [isListening]);
}
