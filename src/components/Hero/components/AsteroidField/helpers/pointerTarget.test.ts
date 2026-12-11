import { describe, expect, it } from "vitest";
import {
	type Asteroid,
	createAsteroid,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import type { BonusShip } from "@/components/Hero/components/AsteroidField/helpers/bonusShip";
import {
	findTargetAt,
	hitTarget,
	hoveredAsteroidIdOf,
} from "@/components/Hero/components/AsteroidField/helpers/pointerTarget";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";

const ship: BonusShip = { x: 500, y: 300, velocityX: 450, velocityY: 0 };

function rockAt(x: number, y: number): Asteroid {
	return createAsteroid(
		1,
		"large",
		40,
		{ x, y, velocityX: 0, velocityY: 0 },
		seededRandom(1),
	);
}

function fieldWith(
	asteroids: Asteroid[],
	bonusShip: BonusShip | null,
): AsteroidField {
	return {
		width: 1440,
		height: 860,
		holeCenter: { x: 1123, y: 447 },
		asteroids,
		debris: [],
		nextAsteroidId: 2,
		secondsUntilNextSpawn: 1,
		bonusShip,
		secondsUntilBonusShip: 10,
	};
}

describe("findTargetAt", () => {
	it("finds the bonus ship under the pointer", () => {
		const field = fieldWith([], ship);

		expect(findTargetAt(field, { x: 505, y: 302 }, 4)).toEqual({
			kind: "bonusShip",
		});
	});

	it("picks the bonus ship over a rock behind it", () => {
		const field = fieldWith([rockAt(500, 300)], ship);

		expect(findTargetAt(field, { x: 500, y: 300 }, 4)?.kind).toBe("bonusShip");
	});

	it("finds a rock when no ship is under the pointer", () => {
		const field = fieldWith([rockAt(200, 200)], ship);

		expect(findTargetAt(field, { x: 200, y: 200 }, 4)?.kind).toBe("rock");
	});

	it("finds nothing in empty space", () => {
		expect(findTargetAt(fieldWith([], ship), { x: 900, y: 700 }, 4)).toBeNull();
	});
});

describe("hitTarget", () => {
	it("blows up a hit bonus ship into a burst of debris", () => {
		const field = fieldWith([], ship);

		const afterHit = hitTarget(field, { kind: "bonusShip" });

		expect(afterHit.bonusShip).toBeNull();
		expect(afterHit.debris.length).toBeGreaterThan(16);
		for (const piece of afterHit.debris) {
			expect(piece).toMatchObject({ x: ship.x, y: ship.y });
		}
	});

	it("leaves the rocks alone when the ship is hit", () => {
		const field = fieldWith([rockAt(200, 200)], ship);

		expect(hitTarget(field, { kind: "bonusShip" }).asteroids).toEqual(
			field.asteroids,
		);
	});
});

describe("hoveredAsteroidIdOf", () => {
	it("only highlights rocks", () => {
		const rock = rockAt(200, 200);

		expect(hoveredAsteroidIdOf({ kind: "rock", asteroid: rock })).toBe(1);
		expect(hoveredAsteroidIdOf({ kind: "bonusShip" })).toBeNull();
		expect(hoveredAsteroidIdOf(null)).toBeNull();
	});
});
