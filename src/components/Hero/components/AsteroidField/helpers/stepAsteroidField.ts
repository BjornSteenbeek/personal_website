import type {
	Asteroid,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	type AsteroidField,
	addAsteroid,
	asteroidsInField,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	isSwallowed,
	pullTowardsHole,
} from "@/components/Hero/components/AsteroidField/helpers/blackHoleGravity";
import { driftDebris } from "@/components/Hero/components/AsteroidField/helpers/debris";
import {
	type FieldSize,
	placeAtEdge,
} from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";

export type AsteroidFieldStep = {
	field: AsteroidField;
	swallowedCount: number;
};

const secondsBetweenSpawns = 0.9;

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
