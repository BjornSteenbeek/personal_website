import type {
	Asteroid,
	Point,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { isBonusShipAt } from "@/components/Hero/components/AsteroidField/helpers/bonusShip";
import {
	breakAsteroid,
	findAsteroidAt,
} from "@/components/Hero/components/AsteroidField/helpers/breakAsteroid";
import { explodeBonusShip } from "@/components/Hero/components/AsteroidField/helpers/explodeBonusShip";

export type PointerTarget =
	| { kind: "bonusShip" }
	| { kind: "rock"; asteroid: Asteroid };

export function findTargetAt(
	field: AsteroidField,
	point: Point,
	padding: number,
): PointerTarget | null {
	if (field.bonusShip && isBonusShipAt(field.bonusShip, point, padding)) {
		return { kind: "bonusShip" };
	}
	const asteroid = findAsteroidAt(field, point, padding);
	return asteroid ? { kind: "rock", asteroid } : null;
}

export function hitTarget(field: AsteroidField, target: PointerTarget) {
	if (target.kind === "bonusShip") {
		return explodeBonusShip(field);
	}
	return breakAsteroid(field, target.asteroid);
}

export function hoveredAsteroidIdOf(target: PointerTarget | null) {
	return target?.kind === "rock" ? target.asteroid.id : null;
}
