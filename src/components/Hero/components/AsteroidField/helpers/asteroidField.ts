import {
	type Asteroid,
	type AsteroidSize,
	createAsteroid,
	type Motion,
	pickAsteroidRadius,
	type Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	isSwallowed,
	pullTowardsHole,
} from "@/components/Hero/components/AsteroidField/helpers/blackHoleGravity";
import {
	type Debris,
	driftDebris,
} from "@/components/Hero/components/AsteroidField/helpers/debris";
import {
	type FieldSize,
	placeAtEdge,
	placeInside,
} from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";

export type AsteroidField = FieldSize & {
	asteroids: Asteroid[];
	debris: Debris[];
	nextAsteroidId: number;
	secondsUntilNextSpawn: number;
};

export type AsteroidFieldStep = {
	field: AsteroidField;
	swallowedCount: number;
};

export const asteroidsInField = 9;
const secondsBetweenSpawns = 0.9;

export function addAsteroid(
	field: AsteroidField,
	size: AsteroidSize,
	placeAsteroid: (radius: number) => Motion,
	random: Random,
): AsteroidField {
	const radius = pickAsteroidRadius(size, random);
	const asteroid = createAsteroid(
		field.nextAsteroidId,
		size,
		radius,
		placeAsteroid(radius),
		random,
	);
	return {
		...field,
		asteroids: [...field.asteroids, asteroid],
		nextAsteroidId: field.nextAsteroidId + 1,
	};
}

export function createAsteroidField(
	size: FieldSize,
	random: Random = Math.random,
): AsteroidField {
	const emptyField: AsteroidField = {
		...size,
		asteroids: [],
		debris: [],
		nextAsteroidId: 1,
		secondsUntilNextSpawn: 0,
	};
	return Array.from({ length: asteroidsInField }).reduce<AsteroidField>(
		(field) =>
			addAsteroid(field, "large", () => placeInside(size, random), random),
		emptyField,
	);
}

export function resizeAsteroidField(
	field: AsteroidField,
	size: FieldSize,
): AsteroidField {
	return { ...field, ...size };
}

function wrapAxis(position: number, radius: number, length: number) {
	const margin = radius * 2.5;
	if (position < -margin) {
		return length + radius * 2;
	}
	if (position > length + margin) {
		return -radius * 2;
	}
	return position;
}

function wrapAroundField(asteroid: Asteroid, field: FieldSize): Asteroid {
	return {
		...asteroid,
		x: wrapAxis(asteroid.x, asteroid.radius, field.width),
		y: wrapAxis(asteroid.y, asteroid.radius, field.height),
	};
}

function spawnWhenRoomLeft(field: AsteroidField, random: Random) {
	const hasRoom = field.asteroids.length < asteroidsInField;
	if (!hasRoom || field.secondsUntilNextSpawn > 0) {
		return field;
	}
	const fieldWithNewAsteroid = addAsteroid(
		field,
		"large",
		(radius) => placeAtEdge(field, radius, random),
		random,
	);
	return {
		...fieldWithNewAsteroid,
		secondsUntilNextSpawn: secondsBetweenSpawns,
	};
}

export function stepAsteroidField(
	field: AsteroidField,
	seconds: number,
	random: Random = Math.random,
): AsteroidFieldStep {
	const moved = field.asteroids.map((asteroid) =>
		pullTowardsHole(asteroid, field.holeCenter, seconds),
	);
	const remaining = moved
		.filter((asteroid) => !isSwallowed(asteroid, field.holeCenter))
		.map((asteroid) => wrapAroundField(asteroid, field));
	const steppedField = spawnWhenRoomLeft(
		{
			...field,
			asteroids: remaining,
			debris: driftDebris(field.debris, seconds),
			secondsUntilNextSpawn: field.secondsUntilNextSpawn - seconds,
		},
		random,
	);
	return {
		field: steppedField,
		swallowedCount: moved.length - remaining.length,
	};
}
