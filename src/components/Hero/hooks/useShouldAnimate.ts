"use client";

import type { RefObject } from "react";
import { useIsOnScreen } from "@/components/Hero/hooks/useIsOnScreen";
import { useIsPageVisible } from "@/components/Hero/hooks/useIsPageVisible";
import { usePrefersReducedMotion } from "@/components/Hero/hooks/usePrefersReducedMotion";

export function useShouldAnimate(
	elementRef: RefObject<HTMLElement | null>,
	isPaused: boolean,
) {
	const prefersReducedMotion = usePrefersReducedMotion();
	const isOnScreen = useIsOnScreen(elementRef);
	const isPageVisible = useIsPageVisible();

	return !isPaused && !prefersReducedMotion && isOnScreen && isPageVisible;
}
