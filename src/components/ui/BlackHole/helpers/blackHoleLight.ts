import type {
	BlackHoleShape,
	PointOnBlackHole,
} from "@/components/ui/BlackHole/helpers/blackHoleShape";

const diskFadeOutTemperature = 0.18;
const glowFadeStartShareOfEdgeDistance = 0.6;

export function diskIntensity(
	shape: BlackHoleShape,
	point: PointOnBlackHole,
	time: number,
) {
	const { innerDiskRadius, outerDiskRadius, shadowRadius } = shape;
	const { diskRadius, offsetX, tiltedOffsetY } = point;
	const temperature =
		1 - (diskRadius - innerDiskRadius) / (outerDiskRadius - innerDiskRadius);
	const angle = Math.atan2(tiltedOffsetY, offsetX);
	const orbitalSpeed = 1.4 * (innerDiskRadius / diskRadius) ** 1.5;
	const streaks =
		0.7 +
		0.3 *
			Math.sin(
				angle * 5 +
					diskRadius * (5.3 / shadowRadius) -
					time * orbitalSpeed * 2.2,
			) *
			Math.cos(
				angle * 3 - diskRadius * (2.2 / shadowRadius) + time * orbitalSpeed,
			);
	const dopplerBrightening = 1 - 0.38 * (offsetX / diskRadius);
	const intensity = temperature ** 1.15 * streaks * dopplerBrightening;
	if (temperature < diskFadeOutTemperature) {
		return (intensity * temperature) / diskFadeOutTemperature;
	}
	return intensity;
}

export function haloIntensity(
	shape: BlackHoleShape,
	point: PointOnBlackHole,
	time: number,
) {
	const { offsetX, offsetY, distance } = point;
	const haloStart = shape.shadowRadius * 1.08;
	const haloWidth = shape.shadowRadius * (0.5 - (0.22 * offsetY) / distance);
	const isInHalo = distance > haloStart && distance < haloStart + haloWidth;
	if (!isInHalo) {
		return 0;
	}
	const fade = 1 - (distance - haloStart) / haloWidth;
	const shimmer =
		0.82 + 0.18 * Math.sin(Math.atan2(offsetY, offsetX) * 6 - time * 1.8);
	return fade ** 1.5 * shimmer * (1 - (0.3 * offsetX) / distance);
}

function fadeTowardsEdge(shape: BlackHoleShape, point: PointOnBlackHole) {
	const fadeLength =
		shape.edgeDistance * (1 - glowFadeStartShareOfEdgeDistance);
	const fade = (shape.edgeDistance - point.distance) / fadeLength;
	return Math.min(1, Math.max(0, fade));
}

export function glowIntensity(shape: BlackHoleShape, point: PointOnBlackHole) {
	const glow = Math.min(
		0.24,
		0.22 * (shape.shadowRadius / point.distance) ** 1.4,
	);
	return glow * fadeTowardsEdge(shape, point);
}
