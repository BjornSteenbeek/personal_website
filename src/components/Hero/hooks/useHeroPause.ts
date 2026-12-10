"use client";

import { useState } from "react";
import { usePrefersReducedMotion } from "@/components/Hero/hooks/usePrefersReducedMotion";

export function useHeroPause() {
	const prefersReducedMotion = usePrefersReducedMotion();
	const [pausedByVisitor, setPausedByVisitor] = useState<boolean | null>(null);
	const isPaused = pausedByVisitor ?? prefersReducedMotion;

	return {
		isPaused,
		togglePause: () => setPausedByVisitor(!isPaused),
	};
}
