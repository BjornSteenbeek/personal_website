"use client";

import { Box, chakra } from "@chakra-ui/react";
import { type RefObject, useRef } from "react";
import type { AsteroidSize } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { FieldPace } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { useAsteroidFieldAnimation } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidFieldAnimation";
import { useAsteroidPointer } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidPointer";
import { useFieldSize } from "@/components/Hero/components/AsteroidField/hooks/useFieldSize";
import { useShouldAnimate } from "@/components/Hero/hooks/useShouldAnimate";
import { asteroidFieldRecipe } from "@/theme/recipes/asteroidField";

const AsteroidCanvas = chakra("canvas", asteroidFieldRecipe);

function aimOf(isPaused: boolean, isPointingAtTarget: boolean) {
	if (isPaused) {
		return "paused";
	}
	return isPointingAtTarget ? "target" : "space";
}

type AsteroidFieldProps = {
	holeAnchorRef: RefObject<HTMLElement | null>;
	isPaused: boolean;
	pace: FieldPace;
	onRockBroken: (size: AsteroidSize) => void;
	onBonusShipDestroyed: () => void;
	onRocksSwallowed: (swallowedCount: number) => void;
};

export function AsteroidField({
	holeAnchorRef,
	isPaused,
	pace,
	onRockBroken,
	onBonusShipDestroyed,
	onRocksSwallowed,
}: AsteroidFieldProps) {
	const fieldRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const fieldSize = useFieldSize(fieldRef, holeAnchorRef);
	const shouldAnimate = useShouldAnimate(fieldRef, isPaused);
	const scene = useAsteroidFieldAnimation(canvasRef, {
		fieldSize,
		pixelSize: 3,
		pace,
		shouldAnimate,
		onRocksSwallowed,
	});
	const { isPointingAtTarget, ...pointerHandlers } = useAsteroidPointer(
		canvasRef,
		scene,
		{ isPaused, onRockBroken, onBonusShipDestroyed },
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
				aim={aimOf(isPaused, isPointingAtTarget)}
				position="absolute"
				top="0"
				left="0"
				{...pointerHandlers}
			/>
		</Box>
	);
}
