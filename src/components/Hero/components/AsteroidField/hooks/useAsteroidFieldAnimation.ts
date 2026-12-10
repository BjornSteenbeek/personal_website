"use client";

import { type RefObject, useEffect, useRef } from "react";
import {
	type AsteroidField,
	createAsteroidField,
	resizeAsteroidField,
	stepAsteroidField,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	createAsteroidPainter,
	type PaintAsteroidField,
	paintNothing,
} from "@/components/Hero/components/AsteroidField/helpers/createAsteroidPainter";
import type { FieldSize } from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";
import { startAnimationLoop } from "@/components/Hero/helpers/startAnimationLoop";

type AsteroidFieldAnimation = {
	fieldSize: FieldSize | null;
	pixelSize: number;
	shouldAnimate: boolean;
};

export function useAsteroidFieldAnimation(
	canvasRef: RefObject<HTMLCanvasElement | null>,
	{ fieldSize, pixelSize, shouldAnimate }: AsteroidFieldAnimation,
) {
	const asteroidFieldRef = useRef<AsteroidField | null>(null);
	const paintRef = useRef<PaintAsteroidField>(paintNothing);

	useEffect(() => {
		if (!canvasRef.current || !fieldSize) {
			return;
		}
		const asteroidField = asteroidFieldRef.current
			? resizeAsteroidField(asteroidFieldRef.current, fieldSize)
			: createAsteroidField(fieldSize);
		asteroidFieldRef.current = asteroidField;
		paintRef.current = createAsteroidPainter(
			canvasRef.current,
			fieldSize,
			pixelSize,
		);
		paintRef.current(asteroidField);
	}, [canvasRef, fieldSize, pixelSize]);

	useEffect(() => {
		if (!shouldAnimate) {
			return;
		}
		return startAnimationLoop((secondsSinceLastFrame) => {
			if (!asteroidFieldRef.current) {
				return;
			}
			const step = stepAsteroidField(
				asteroidFieldRef.current,
				secondsSinceLastFrame,
			);
			asteroidFieldRef.current = step.field;
			paintRef.current(step.field);
		});
	}, [shouldAnimate]);

	return asteroidFieldRef;
}
