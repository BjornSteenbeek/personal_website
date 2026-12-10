"use client";

import { type RefObject, useEffect, useRef } from "react";
import { planBlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/blackHoleFrame";
import {
	createBlackHolePainter,
	type PaintBlackHole,
	paintNothing,
} from "@/components/Hero/components/BlackHole/helpers/createBlackHolePainter";
import { startAnimationLoop } from "@/components/Hero/components/BlackHole/helpers/startAnimationLoop";

type BlackHoleAnimation = {
	width: number;
	height: number;
	pixelSize: number;
	shouldAnimate: boolean;
};

export function useBlackHoleAnimation(
	canvasRef: RefObject<HTMLCanvasElement | null>,
	{ width, height, pixelSize, shouldAnimate }: BlackHoleAnimation,
) {
	const elapsedSecondsRef = useRef(0);
	const paintRef = useRef<PaintBlackHole>(paintNothing);

	useEffect(() => {
		if (!canvasRef.current) {
			return;
		}
		const frame = planBlackHoleFrame(width, height, pixelSize);
		paintRef.current = createBlackHolePainter(canvasRef.current, frame);
		paintRef.current(elapsedSecondsRef.current);
	}, [canvasRef, width, height, pixelSize]);

	useEffect(() => {
		if (!shouldAnimate) {
			return;
		}
		return startAnimationLoop((secondsSinceLastFrame) => {
			elapsedSecondsRef.current += secondsSinceLastFrame;
			paintRef.current(elapsedSecondsRef.current);
		});
	}, [shouldAnimate]);
}
