"use client";

import type { RefObject } from "react";
import { useIsOnScreen } from "@/components/Hero/components/BlackHole/hooks/useIsOnScreen";
import { useIsPageVisible } from "@/components/Hero/components/BlackHole/hooks/useIsPageVisible";
import { usePrefersReducedMotion } from "@/components/Hero/components/BlackHole/hooks/usePrefersReducedMotion";

export function useShouldAnimateBlackHole(
	blackHoleRef: RefObject<HTMLElement | null>,
	isPaused: boolean,
) {
	const prefersReducedMotion = usePrefersReducedMotion();
	const isOnScreen = useIsOnScreen(blackHoleRef);
	const isPageVisible = useIsPageVisible();

	return !isPaused && !prefersReducedMotion && isOnScreen && isPageVisible;
}
