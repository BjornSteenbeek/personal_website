"use client";

import { Box, chakra } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { planBlackHoleFrame } from "@/components/ui/BlackHole/helpers/blackHoleFrame";
import { createBlackHolePainter } from "@/components/ui/BlackHole/helpers/createBlackHolePainter";
import { blackHoleRecipe } from "@/theme/recipes/blackHole";

const BlackHoleCanvas = chakra("canvas", blackHoleRecipe);

export type BlackHoleProps = {
	width?: number;
	height?: number;
	pixelSize?: number;
};

export function BlackHole({
	width = 440,
	height = 300,
	pixelSize = 3,
}: BlackHoleProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		if (!canvasRef.current) {
			return;
		}
		const frame = planBlackHoleFrame(width, height, pixelSize);
		createBlackHolePainter(canvasRef.current, frame)(0);
	}, [width, height, pixelSize]);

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
