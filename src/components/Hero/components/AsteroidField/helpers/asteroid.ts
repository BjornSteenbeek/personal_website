export type Random = () => number;

export type Point = { x: number; y: number };

export type AsteroidSize = "large" | "medium" | "small";

export type Motion = Point & { velocityX: number; velocityY: number };

export type Crater = { x: number; y: number; radius: number };

export type Asteroid = Motion & {
	id: number;
	size: AsteroidSize;
	radius: number;
	rotationInDegrees: number;
	spinInDegreesPerSecond: number;
	scale: number;
	outlinePhases: [number, number, number];
	craters: Crater[];
	surfaceSeed: number;
};

const radiusRange: Record<AsteroidSize, { smallest: number; spread: number }> =
	{
		large: { smallest: 36, spread: 18 },
		medium: { smallest: 22, spread: 8 },
		small: { smallest: 12, spread: 5 },
	};

const craterCountRange: Record<
	AsteroidSize,
	{ fewest: number; spread: number }
> = {
	large: { fewest: 3, spread: 2 },
	medium: { fewest: 1, spread: 2 },
	small: { fewest: 0, spread: 2 },
};

const fullTurn = Math.PI * 2;

export function pickAsteroidRadius(size: AsteroidSize, random: Random) {
	const { smallest, spread } = radiusRange[size];
	return smallest + random() * spread;
}

function createCrater(random: Random): Crater {
	const angle = random() * fullTurn;
	const distanceFromCenter = random() * 0.5;
	return {
		x: Math.cos(angle) * distanceFromCenter,
		y: Math.sin(angle) * distanceFromCenter,
		radius: 0.16 + random() * 0.16,
	};
}

function createCraters(size: AsteroidSize, random: Random) {
	const { fewest, spread } = craterCountRange[size];
	const craterCount = fewest + Math.floor(random() * spread);
	return Array.from({ length: craterCount }, () => createCrater(random));
}

export function createAsteroid(
	id: number,
	size: AsteroidSize,
	radius: number,
	motion: Motion,
	random: Random,
): Asteroid {
	return {
		id,
		size,
		radius,
		...motion,
		rotationInDegrees: random() * 360,
		spinInDegreesPerSecond: (random() - 0.5) * 50,
		scale: 1,
		outlinePhases: [
			random() * fullTurn,
			random() * fullTurn,
			random() * fullTurn,
		],
		craters: createCraters(size, random),
		surfaceSeed: random() * 1000,
	};
}
