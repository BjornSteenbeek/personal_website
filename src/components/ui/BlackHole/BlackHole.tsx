"use client";

import { Box, chakra } from "@chakra-ui/react";
import { useRef } from "react";
import { useBlackHoleAnimation } from "@/components/ui/BlackHole/hooks/useBlackHoleAnimation";
import { usePrefersReducedMotion } from "@/components/ui/BlackHole/hooks/usePrefersReducedMotion";
import { blackHoleRecipe } from "@/theme/recipes/blackHole";

const BlackHoleCanvas = chakra("canvas", blackHoleRecipe);

export type BlackHoleProps = {
	width?: number;
	height?: number;
	pixelSize?: number;
	isPaused?: boolean;
};

export function BlackHole({
	width = 440,
	height = 300,
	pixelSize = 3,
	isPaused = false,
}: BlackHoleProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const prefersReducedMotion = usePrefersReducedMotion();
	useBlackHoleAnimation(canvasRef, {
		width,
		height,
		pixelSize,
		shouldAnimate: !isPaused && !prefersReducedMotion,
	});

	return (
		<Box
			data-testid="black-hole"
			aria-hidden="true"
			position="relative"
			overflow="hidden"
			width={`${width}px`}
			height={`${height}px`}
			pointerEvents="none"
		>
			<BlackHoleCanvas ref={canvasRef} position="absolute" top="0" left="0" />
		</Box>
	);
}
