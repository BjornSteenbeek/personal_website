"use client";

import {
	type RefObject,
	useEffect,
	useEffectEvent,
	useMemo,
	useRef,
} from "react";
import {
	createAsteroidField,
	resizeAsteroidField,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	type AsteroidScene,
	createAsteroidPainter,
	type PaintAsteroidScene,
	paintNothing,
} from "@/components/Hero/components/AsteroidField/helpers/createAsteroidPainter";
import type { FieldSize } from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";
import { stepAsteroidField } from "@/components/Hero/components/AsteroidField/helpers/stepAsteroidField";
import { startAnimationLoop } from "@/components/Hero/helpers/startAnimationLoop";

type AsteroidFieldAnimation = {
	fieldSize: FieldSize | null;
	pixelSize: number;
	shouldAnimate: boolean;
	onRocksSwallowed: (swallowedCount: number) => void;
};

export type AsteroidSceneControls = {
	currentScene: () => AsteroidScene | null;
	showScene: (scene: AsteroidScene) => void;
};

function sceneForSize(scene: AsteroidScene | null, fieldSize: FieldSize) {
	if (!scene) {
		return { field: createAsteroidField(fieldSize), hoveredAsteroidId: null };
	}
	return { ...scene, field: resizeAsteroidField(scene.field, fieldSize) };
}

export function useAsteroidFieldAnimation(
	canvasRef: RefObject<HTMLCanvasElement | null>,
	{
		fieldSize,
		pixelSize,
		shouldAnimate,
		onRocksSwallowed,
	}: AsteroidFieldAnimation,
): AsteroidSceneControls {
	const sceneRef = useRef<AsteroidScene | null>(null);
	const paintRef = useRef<PaintAsteroidScene>(paintNothing);
	const controls = useMemo<AsteroidSceneControls>(
		() => ({
			currentScene: () => sceneRef.current,
			showScene: (scene) => {
				sceneRef.current = scene;
				paintRef.current(scene);
			},
		}),
		[],
	);

	useEffect(() => {
		if (!canvasRef.current || !fieldSize) {
			return;
		}
		paintRef.current = createAsteroidPainter(
			canvasRef.current,
			fieldSize,
			pixelSize,
		);
		controls.showScene(sceneForSize(sceneRef.current, fieldSize));
	}, [canvasRef, controls, fieldSize, pixelSize]);

	const reportSwallowedRocks = useEffectEvent((swallowedCount: number) => {
		if (swallowedCount > 0) {
			onRocksSwallowed(swallowedCount);
		}
	});

	useEffect(() => {
		if (!shouldAnimate) {
			return;
		}
		return startAnimationLoop((secondsSinceLastFrame) => {
			const scene = sceneRef.current;
			if (!scene) {
				return;
			}
			const step = stepAsteroidField(scene.field, secondsSinceLastFrame);
			controls.showScene({ ...scene, field: step.field });
			reportSwallowedRocks(step.swallowedCount);
		});
	}, [controls, shouldAnimate]);

	return controls;
}
