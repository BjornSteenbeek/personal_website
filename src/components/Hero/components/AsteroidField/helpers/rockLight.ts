import type {
	Asteroid,
	Point,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type Direction = { x: number; y: number; z: number };

export type RockLight = {
	towardsDisk: Direction;
	diskBrightness: number;
	starlight: Direction;
};

const starlight: Direction = { x: -0.42, y: -0.78, z: 0.46 };
const starlightStrength = 0.38;
const ambientLight = 0.05;
const dimmestDisk = 0.22;

export function lightRock(
	asteroid: Asteroid,
	holeCenter: Point,
	fieldWidth: number,
): RockLight {
	const towardsHoleX = holeCenter.x - asteroid.x;
	const towardsHoleY = holeCenter.y - asteroid.y;
	const distance = Math.hypot(towardsHoleX, towardsHoleY) || 1;
	return {
		towardsDisk: {
			x: (towardsHoleX / distance) * 0.82,
			y: (towardsHoleY / distance) * 0.82,
			z: 0.57,
		},
		diskBrightness: Math.min(
			1,
			Math.max(dimmestDisk, 1.3 - distance / (fieldWidth * 0.55)),
		),
		starlight,
	};
}

function facing(normal: Direction, light: Direction) {
	return Math.max(
		0,
		normal.x * light.x + normal.y * light.y + normal.z * light.z,
	);
}

export function shineOnSurface(
	light: RockLight,
	normal: Direction,
	albedo: number,
) {
	const disk = facing(normal, light.towardsDisk) * light.diskBrightness;
	const stars = facing(normal, light.starlight) * starlightStrength;
	const intensity = albedo * (ambientLight + stars + disk * 0.95);
	return { intensity, isLitByDisk: disk > stars * 1.25 && intensity > 0.2 };
}
