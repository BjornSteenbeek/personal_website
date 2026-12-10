import type {
	Asteroid,
	AsteroidSize,
	Point,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	type AsteroidField,
	addAsteroid,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { burstIntoDebris } from "@/components/Hero/components/AsteroidField/helpers/debris";

const smallerSize: Record<AsteroidSize, AsteroidSize | null> = {
	large: "medium",
	medium: "small",
	small: null,
};

const grabbableShare = 0.92;

function distanceTo(asteroid: Asteroid, point: Point) {
	return Math.hypot(asteroid.x - point.x, asteroid.y - point.y);
}

export function findAsteroidAt(
	field: AsteroidField,
	point: Point,
	padding: number,
) {
	const grabbable = field.asteroids.filter(
		(asteroid) =>
			distanceTo(asteroid, point) <
			asteroid.radius * grabbableShare * asteroid.scale + padding,
	);
	return grabbable.reduce<Asteroid | null>(
		(closest, asteroid) =>
			closest && distanceTo(closest, point) <= distanceTo(asteroid, point)
				? closest
				: asteroid,
		null,
	);
}

function addFragment(
	field: AsteroidField,
	parent: Asteroid,
	size: AsteroidSize,
	side: number,
	random: Random,
) {
	const heading = Math.atan2(parent.velocityY, parent.velocityX);
	const speed = Math.hypot(parent.velocityX, parent.velocityY) + 45;
	const angle = heading + side * (0.6 + random() * 0.6);
	return addAsteroid(
		field,
		size,
		() => ({
			x: parent.x + Math.cos(angle) * parent.radius * 0.4,
			y: parent.y + Math.sin(angle) * parent.radius * 0.4,
			velocityX: Math.cos(angle) * speed,
			velocityY: Math.sin(angle) * speed,
		}),
		random,
	);
}

export function breakAsteroid(
	field: AsteroidField,
	broken: Asteroid,
	random: Random = Math.random,
): AsteroidField {
	const withoutBroken: AsteroidField = {
		...field,
		asteroids: field.asteroids.filter((asteroid) => asteroid.id !== broken.id),
		debris: [...field.debris, ...burstIntoDebris(broken, random)],
	};
	const fragmentSize = smallerSize[broken.size];
	if (!fragmentSize) {
		return withoutBroken;
	}
	return [-1, 1].reduce(
		(fieldSoFar, side) =>
			addFragment(fieldSoFar, broken, fragmentSize, side, random),
		withoutBroken,
	);
}
