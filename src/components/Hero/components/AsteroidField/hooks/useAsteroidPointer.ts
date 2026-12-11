"use client";

import { type PointerEvent, type RefObject, useEffect, useState } from "react";
import type {
	AsteroidSize,
	Point,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	findTargetAt,
	hitTarget,
	hoveredAsteroidIdOf,
	type PointerTarget,
} from "@/components/Hero/components/AsteroidField/helpers/pointerTarget";
import type { AsteroidSceneControls } from "@/components/Hero/components/AsteroidField/hooks/useAsteroidFieldAnimation";

const hitPadding = 4;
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
	onBonusShipDestroyed: () => void;
};

export function useAsteroidPointer(
	canvasRef: RefObject<HTMLCanvasElement | null>,
	scene: AsteroidSceneControls,
	{ isPaused, onRockBroken, onBonusShipDestroyed }: AsteroidPointerOptions,
) {
	const [isPointingAtTarget, setIsPointingAtTarget] = useState(false);

	useEffect(() => {
		if (!isPaused) {
			return;
		}
		setIsPointingAtTarget(false);
		const current = scene.currentScene();
		if (current?.hoveredAsteroidId) {
			scene.showScene({ ...current, hoveredAsteroidId: null });
		}
	}, [isPaused, scene]);

	function hover(target: PointerTarget | null) {
		setIsPointingAtTarget(target !== null);
		const current = scene.currentScene();
		const hoveredAsteroidId = hoveredAsteroidIdOf(target);
		if (!current || current.hoveredAsteroidId === hoveredAsteroidId) {
			return;
		}
		scene.showScene({ ...current, hoveredAsteroidId });
	}

	function reportHit(target: PointerTarget) {
		if (target.kind === "bonusShip") {
			onBonusShipDestroyed();
			return;
		}
		onRockBroken(target.asteroid.size);
	}

	function hitTargetUnderPointer(event: PointerEvent) {
		const current = scene.currentScene();
		const point = pointOnCanvas(canvasRef.current, event);
		if (isPaused || !current || !point) {
			return;
		}
		const target = findTargetAt(current.field, point, hitPadding);
		if (!target) {
			return;
		}
		scene.showScene({
			field: hitTarget(current.field, target),
			hoveredAsteroidId: null,
		});
		setIsPointingAtTarget(false);
		reportHit(target);
	}

	function hoverTargetUnderPointer(event: PointerEvent) {
		const current = scene.currentScene();
		const point = pointOnCanvas(canvasRef.current, event);
		if (isPaused || !current || !point) {
			return;
		}
		hover(findTargetAt(current.field, point, hoverPadding));
	}

	return {
		isPointingAtTarget,
		onPointerDown: hitTargetUnderPointer,
		onPointerMove: hoverTargetUnderPointer,
		onPointerLeave: () => hover(null),
	};
}
