import {
	type Asteroid,
	type AsteroidSize,
	createAsteroid,
	type Motion,
	pickAsteroidRadius,
	type Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { Debris } from "@/components/Hero/components/AsteroidField/helpers/debris";
import {
	type FieldSize,
	placeInside,
} from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";

export type AsteroidField = FieldSize & {
	asteroids: Asteroid[];
	debris: Debris[];
	nextAsteroidId: number;
	secondsUntilNextSpawn: number;
};

export const asteroidsInField = 9;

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
