export type BlackHoleShape = {
	centerX: number;
	centerY: number;
	shadowRadius: number;
	innerDiskRadius: number;
	outerDiskRadius: number;
	photonRingWidth: number;
	glowRadius: number;
};

export type PointOnBlackHole = {
	offsetX: number;
	offsetY: number;
	distance: number;
	diskRadius: number;
	tiltedOffsetY: number;
};

const diskTilt = 0.2;
const glowRadiusInShadowRadii = 6.5;

export function measureBlackHole(
	width: number,
	height: number,
): BlackHoleShape {
	const shadowRadius = Math.min(width, height) / 2 / glowRadiusInShadowRadii;
	return {
		centerX: width / 2,
		centerY: height / 2,
		shadowRadius,
		innerDiskRadius: shadowRadius * 1.55,
		outerDiskRadius: shadowRadius * 4.6,
		photonRingWidth: Math.max(2, shadowRadius * 0.07),
		glowRadius: shadowRadius * glowRadiusInShadowRadii,
	};
}

export function locatePoint(
	shape: BlackHoleShape,
	x: number,
	y: number,
): PointOnBlackHole {
	const offsetX = x - shape.centerX;
	const offsetY = y - shape.centerY;
	const tiltedOffsetY = offsetY / diskTilt;
	return {
		offsetX,
		offsetY,
		distance: Math.hypot(offsetX, offsetY),
		diskRadius: Math.hypot(offsetX, tiltedOffsetY),
		tiltedOffsetY,
	};
}

export function isOnDisk(shape: BlackHoleShape, point: PointOnBlackHole) {
	return (
		point.diskRadius > shape.innerDiskRadius &&
		point.diskRadius < shape.outerDiskRadius
	);
}
