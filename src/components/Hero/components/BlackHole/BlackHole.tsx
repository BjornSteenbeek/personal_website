"use client";

import { Box, chakra } from "@chakra-ui/react";
import { useRef } from "react";
import { useBlackHoleAnimation } from "@/components/Hero/components/BlackHole/hooks/useBlackHoleAnimation";
import { useShouldAnimateBlackHole } from "@/components/Hero/components/BlackHole/hooks/useShouldAnimateBlackHole";
import { blackHoleRecipe } from "@/theme/recipes/blackHole";

const BlackHoleCanvas = chakra("canvas", blackHoleRecipe);

export type BlackHoleProps = {
	width?: number;
	height?: number;
	pixelSize?: number;
	isPaused?: boolean;
};

export function BlackHole({
	width = 572,
	height = 572,
	pixelSize = 3,
	isPaused = false,
}: BlackHoleProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const blackHoleRef = useRef<HTMLDivElement>(null);
	const shouldAnimate = useShouldAnimateBlackHole(blackHoleRef, isPaused);
	useBlackHoleAnimation(canvasRef, {
		width,
		height,
		pixelSize,
		shouldAnimate,
	});

	return (
		<Box
			ref={blackHoleRef}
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
