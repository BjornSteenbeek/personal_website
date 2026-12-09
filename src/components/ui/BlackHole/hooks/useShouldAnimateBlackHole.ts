"use client";

import type { RefObject } from "react";
import { useIsOnScreen } from "@/components/ui/BlackHole/hooks/useIsOnScreen";
import { useIsPageVisible } from "@/components/ui/BlackHole/hooks/useIsPageVisible";
import { usePrefersReducedMotion } from "@/components/ui/BlackHole/hooks/usePrefersReducedMotion";

export function useShouldAnimateBlackHole(
	blackHoleRef: RefObject<HTMLElement | null>,
	isPaused: boolean,
) {
	const prefersReducedMotion = usePrefersReducedMotion();
	const isOnScreen = useIsOnScreen(blackHoleRef);
	const isPageVisible = useIsPageVisible();

	return !isPaused && !prefersReducedMotion && isOnScreen && isPageVisible;
}
