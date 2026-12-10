"use client";

import type { RefObject } from "react";
import { useIsOnScreen } from "@/components/Hero/hooks/useIsOnScreen";
import { useIsPageVisible } from "@/components/Hero/hooks/useIsPageVisible";

export function useShouldAnimate(
	elementRef: RefObject<HTMLElement | null>,
	isPaused: boolean,
) {
	const isOnScreen = useIsOnScreen(elementRef);
	const isPageVisible = useIsPageVisible();

	return !isPaused && isOnScreen && isPageVisible;
}
