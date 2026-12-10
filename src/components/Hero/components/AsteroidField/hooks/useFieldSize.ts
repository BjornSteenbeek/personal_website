"use client";

import { type RefObject, useEffect, useState } from "react";
import type { FieldSize } from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";

function measureField(
	field: HTMLElement,
	holeAnchor: HTMLElement | null,
): FieldSize {
	const fieldBox = field.getBoundingClientRect();
	const width = field.clientWidth;
	const height = field.clientHeight;
	if (!holeAnchor) {
		return { width, height, holeCenter: { x: width / 2, y: height / 2 } };
	}
	const anchorBox = holeAnchor.getBoundingClientRect();
	return {
		width,
		height,
		holeCenter: {
			x: anchorBox.left - fieldBox.left,
			y: anchorBox.top - fieldBox.top,
		},
	};
}

export function useFieldSize(
	fieldRef: RefObject<HTMLElement | null>,
	holeAnchorRef: RefObject<HTMLElement | null>,
) {
	const [fieldSize, setFieldSize] = useState<FieldSize | null>(null);

	useEffect(() => {
		const field = fieldRef.current;
		if (!field) {
			return;
		}
		const remeasure = () =>
			setFieldSize(measureField(field, holeAnchorRef.current));
		remeasure();
		if (typeof ResizeObserver === "undefined") {
			return;
		}
		const observer = new ResizeObserver(remeasure);
		observer.observe(field);
		return () => observer.disconnect();
	}, [fieldRef, holeAnchorRef]);

	return fieldSize;
}
