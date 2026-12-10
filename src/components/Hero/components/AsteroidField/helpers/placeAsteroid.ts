import type {
	Motion,
	Point,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type FieldSize = { width: number; height: number; holeCenter: Point };

const clearanceAroundHole = 260;
const placementAttempts = 30;

function motionInDirection(point: Point, angle: number, speed: number) {
	return {
		...point,
		velocityX: Math.cos(angle) * speed,
		velocityY: Math.sin(angle) * speed,
	};
}

function pointOnEdge(field: FieldSize, radius: number, random: Random): Point {
	const outside = radius * 2;
	const side = Math.floor(random() * 4);
	const along = random();
	const pointsPerSide = [
		{ x: -outside, y: along * field.height },
		{ x: field.width + outside, y: along * field.height },
		{ x: along * field.width, y: -outside },
		{ x: along * field.width, y: field.height + outside },
	];
	return pointsPerSide[side];
}

export function placeAtEdge(
	field: FieldSize,
	radius: number,
	random: Random,
): Motion {
	const start = pointOnEdge(field, radius, random);
	const targetX = field.width * (0.15 + random() * 0.7);
	const targetY = field.height * (0.15 + random() * 0.7);
	const angle = Math.atan2(targetY - start.y, targetX - start.x);
	return motionInDirection(start, angle, 22 + random() * 30);
}

function isClearOfHole(field: FieldSize, point: Point) {
	const distance = Math.hypot(
		point.x - field.holeCenter.x,
		point.y - field.holeCenter.y,
	);
	return distance >= clearanceAroundHole;
}

function randomPointInField(field: FieldSize, random: Random): Point {
	return { x: random() * field.width, y: random() * field.height };
}

export function placeInside(field: FieldSize, random: Random): Motion {
	const candidates = Array.from({ length: placementAttempts }, () =>
		randomPointInField(field, random),
	);
	const start =
		candidates.find((point) => isClearOfHole(field, point)) ??
		candidates[placementAttempts - 1];
	return motionInDirection(start, random() * Math.PI * 2, 14 + random() * 30);
}
