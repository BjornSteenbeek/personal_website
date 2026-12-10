"use client";

import { Box, chakra } from "@chakra-ui/react";
import { type RefObject, useRef } from "react";
import { useAsteroidFieldAnimation } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidFieldAnimation";
import { useAsteroidPointer } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidPointer";
import { useFieldSize } from "@/components/Hero/components/AsteroidField/hooks/useFieldSize";
import { useShouldAnimate } from "@/components/Hero/hooks/useShouldAnimate";
import { asteroidFieldRecipe } from "@/theme/recipes/asteroidField";

const AsteroidCanvas = chakra("canvas", asteroidFieldRecipe);

type AsteroidFieldProps = {
	holeAnchorRef: RefObject<HTMLElement | null>;
	onRockBroken: () => void;
	onRocksSwallowed: (swallowedCount: number) => void;
};

export function AsteroidField({
	holeAnchorRef,
	onRockBroken,
	onRocksSwallowed,
}: AsteroidFieldProps) {
	const fieldRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const fieldSize = useFieldSize(fieldRef, holeAnchorRef);
	const shouldAnimate = useShouldAnimate(fieldRef, false);
	const scene = useAsteroidFieldAnimation(canvasRef, {
		fieldSize,
		pixelSize: 3,
		shouldAnimate,
		onRocksSwallowed,
	});
	const { isPointingAtRock, ...pointerHandlers } = useAsteroidPointer(
		canvasRef,
		scene,
		onRockBroken,
	);

	return (
		<Box
			ref={fieldRef}
			data-testid="asteroid-field"
			aria-hidden="true"
			position="absolute"
			inset="0"
			overflow="hidden"
		>
			<AsteroidCanvas
				ref={canvasRef}
				aim={isPointingAtRock ? "rock" : "space"}
				position="absolute"
				top="0"
				left="0"
				{...pointerHandlers}
			/>
		</Box>
	);
}
