import type {
	Asteroid,
	Crater,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type SurfacePoint = { x: number; y: number; outlineRadius: number };

function grain(asteroid: Asteroid, column: number, row: number) {
	const wave =
		Math.sin(column * 127.1 + row * 311.7 + asteroid.surfaceSeed) * 43758.5453;
	return wave - Math.floor(wave);
}

export function outlineRadius(
	asteroid: Asteroid,
	radius: number,
	angle: number,
) {
	const [first, second, third] = asteroid.outlinePhases;
	return (
		radius *
		(0.84 +
			0.08 * Math.sin(3 * angle + first) +
			0.05 * Math.sin(5 * angle + second) +
			0.03 * Math.sin(9 * angle + third))
	);
}

export function surfaceAlbedo(asteroid: Asteroid, column: number, row: number) {
	return (
		0.76 +
		0.14 * grain(asteroid, column, row) +
		0.16 *
			grain(asteroid, Math.floor(column / 3) + 57, Math.floor(row / 3) + 91)
	);
}

type SurfaceDent = { x: number; y: number; albedo: number };

const noDent: SurfaceDent = { x: 0, y: 0, albedo: 0 };

function craterDent(
	crater: Crater,
	radius: number,
	point: SurfacePoint,
): SurfaceDent {
	const offsetX = point.x - crater.x * radius;
	const offsetY = point.y - crater.y * radius;
	const craterRadius = Math.max(1.2, crater.radius * radius);
	const distance = Math.hypot(offsetX, offsetY) || 0.001;
	if (distance < craterRadius) {
		return {
			x: -(offsetX / craterRadius) * 0.7,
			y: -(offsetY / craterRadius) * 0.7,
			albedo: -0.1,
		};
	}
	if (distance >= craterRadius * 1.4) {
		return noDent;
	}
	const rim = 1 - (distance - craterRadius) / (craterRadius * 0.4);
	return {
		x: (offsetX / distance) * 0.3 * rim,
		y: (offsetY / distance) * 0.3 * rim,
		albedo: 0.05 * rim,
	};
}

export function shadeSurface(
	asteroid: Asteroid,
	radius: number,
	point: SurfacePoint,
) {
	const bulge = point.outlineRadius * 1.04;
	return asteroid.craters
		.map((crater) => craterDent(crater, radius, point))
		.reduce(
			(surface, dent) => ({
				x: surface.x + dent.x,
				y: surface.y + dent.y,
				albedo: surface.albedo + dent.albedo,
			}),
			{ x: point.x / bulge, y: point.y / bulge, albedo: 0 },
		);
}
