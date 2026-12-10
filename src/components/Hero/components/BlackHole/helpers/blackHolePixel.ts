import type { BlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/blackHoleFrame";
import {
	diskIntensity,
	glowIntensity,
	haloIntensity,
} from "@/components/Hero/components/BlackHole/helpers/blackHoleLight";
import {
	type BlackHoleShape,
	isOnDisk,
	locatePoint,
	type PointOnBlackHole,
} from "@/components/Hero/components/BlackHole/helpers/blackHoleShape";
import {
	ditheredPixel,
	shadowPixel,
	transparentPixel,
} from "@/components/Hero/components/BlackHole/helpers/holePalette";

const photonRingIntensity = 0.97;
const frontDiskBrightening = 1.05;
const backDiskDimming = 0.9;

function behindShadowIntensity(
	shape: BlackHoleShape,
	point: PointOnBlackHole,
	time: number,
) {
	const isBackOfDisk = point.offsetY < 0 && isOnDisk(shape, point);
	const backDisk = isBackOfDisk
		? diskIntensity(shape, point, time) * backDiskDimming
		: 0;
	return Math.max(
		haloIntensity(shape, point, time),
		backDisk,
		glowIntensity(shape, point),
	);
}

function frontDiskPixel(
	shape: BlackHoleShape,
	point: PointOnBlackHole,
	column: number,
	row: number,
	time: number,
) {
	const isFrontOfDisk = point.offsetY >= 0 && isOnDisk(shape, point);
	if (!isFrontOfDisk) {
		return transparentPixel;
	}
	const intensity = diskIntensity(shape, point, time) * frontDiskBrightening;
	return ditheredPixel(intensity, column, row);
}

export function blackHolePixel(
	shape: BlackHoleShape,
	frame: BlackHoleFrame,
	column: number,
	row: number,
	time: number,
) {
	const x = (column + 0.5) * frame.pixelSize;
	const y = (row + 0.5) * frame.pixelSize;
	const point = locatePoint(shape, x, y);
	if (point.distance > shape.glowRadius) {
		return transparentPixel;
	}
	const frontDisk = frontDiskPixel(shape, point, column, row, time);
	if (frontDisk !== transparentPixel) {
		return frontDisk;
	}
	if (point.distance < shape.shadowRadius) {
		return shadowPixel;
	}
	if (point.distance < shape.shadowRadius + shape.photonRingWidth) {
		return ditheredPixel(photonRingIntensity, column, row);
	}
	return ditheredPixel(behindShadowIntensity(shape, point, time), column, row);
}
