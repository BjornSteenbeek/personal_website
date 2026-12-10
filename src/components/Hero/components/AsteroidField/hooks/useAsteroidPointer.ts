"use client";

import { type PointerEvent, type RefObject, useEffect, useState } from "react";
import type {
	AsteroidSize,
	Point,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	breakAsteroid,
	findAsteroidAt,
} from "@/components/Hero/components/AsteroidField/helpers/breakAsteroid";
import type { AsteroidSceneControls } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidFieldAnimation";

const fingerPadding = 14;
const mousePadding = 4;
const hoverPadding = 2;

function pointOnCanvas(
	canvas: HTMLCanvasElement | null,
	event: PointerEvent,
): Point | null {
	if (!canvas) {
		return null;
	}
	const canvasBox = canvas.getBoundingClientRect();
	return {
		x: event.clientX - canvasBox.left,
		y: event.clientY - canvasBox.top,
	};
}

type AsteroidPointerOptions = {
	isPaused: boolean;
	onRockBroken: (size: AsteroidSize) => void;
};

export function useAsteroidPointer(
	canvasRef: RefObject<HTMLCanvasElement | null>,
	scene: AsteroidSceneControls,
	{ isPaused, onRockBroken }: AsteroidPointerOptions,
) {
	const [isPointingAtRock, setIsPointingAtRock] = useState(false);

	useEffect(() => {
		if (!isPaused) {
			return;
		}
		setIsPointingAtRock(false);
		const current = scene.currentScene();
		if (current?.hoveredAsteroidId) {
			scene.showScene({ ...current, hoveredAsteroidId: null });
		}
	}, [isPaused, scene]);

	function hover(asteroidId: number | null) {
		setIsPointingAtRock(asteroidId !== null);
		const current = scene.currentScene();
		if (!current || current.hoveredAsteroidId === asteroidId) {
			return;
		}
		scene.showScene({ ...current, hoveredAsteroidId: asteroidId });
	}

	function breakRockUnderPointer(event: PointerEvent) {
		const current = scene.currentScene();
		const point = pointOnCanvas(canvasRef.current, event);
		if (isPaused || !current || !point) {
			return;
		}
		const padding =
			event.pointerType === "touch" ? fingerPadding : mousePadding;
		const target = findAsteroidAt(current.field, point, padding);
		if (!target) {
			return;
		}
		scene.showScene({
			field: breakAsteroid(current.field, target),
			hoveredAsteroidId: null,
		});
		setIsPointingAtRock(false);
		onRockBroken(target.size);
	}

	function hoverRockUnderPointer(event: PointerEvent) {
		const current = scene.currentScene();
		const point = pointOnCanvas(canvasRef.current, event);
		if (isPaused || !current || !point) {
			return;
		}
		const target = findAsteroidAt(current.field, point, hoverPadding);
		hover(target?.id ?? null);
	}

	return {
		isPointingAtRock,
		onPointerDown: breakRockUnderPointer,
		onPointerMove: hoverRockUnderPointer,
		onPointerLeave: () => hover(null),
	};
}
