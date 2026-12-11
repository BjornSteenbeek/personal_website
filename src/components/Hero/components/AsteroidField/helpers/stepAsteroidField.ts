import type {
	Asteroid,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	type AsteroidField,
	addAsteroid,
	type FieldPace,
	idlePace,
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
import { stepBonusShip } from "@/components/Hero/components/AsteroidField/helpers/stepBonusShip";

export type AsteroidFieldStep = {
	field: AsteroidField;
	swallowedCount: number;
};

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

function spawnWhenRoomLeft(
	field: AsteroidField,
	pace: FieldPace,
	random: Random,
) {
	const hasRoom = field.asteroids.length < pace.asteroidCount;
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
		secondsUntilNextSpawn: pace.secondsBetweenSpawns,
	};
}

export function stepAsteroidField(
	field: AsteroidField,
	seconds: number,
	pace: FieldPace = idlePace,
	random: Random = Math.random,
): AsteroidFieldStep {
	const moved = field.asteroids.map((asteroid) =>
		pullTowardsHole(asteroid, field.holeCenter, seconds),
	);
	const remaining = moved
		.filter((asteroid) => !isSwallowed(asteroid, field.holeCenter))
		.map((asteroid) => wrapAroundField(asteroid, field));
	const steppedField = spawnWhenRoomLeft(
		stepBonusShip(
			{
				...field,
				asteroids: remaining,
				debris: driftDebris(field.debris, seconds),
				secondsUntilNextSpawn: field.secondsUntilNextSpawn - seconds,
			},
			seconds,
			pace,
			random,
		),
		pace,
		random,
	);
	return {
		field: steppedField,
		swallowedCount: moved.length - remaining.length,
	};
}
