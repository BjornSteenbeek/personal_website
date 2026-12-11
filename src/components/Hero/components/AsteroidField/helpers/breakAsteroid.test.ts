import { describe, expect, it } from "vitest";
import {
	type Asteroid,
	type AsteroidSize,
	createAsteroid,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	breakAsteroid,
	findAsteroidAt,
} from "@/components/Hero/components/AsteroidField/helpers/breakAsteroid";
import { driftDebris } from "@/components/Hero/components/AsteroidField/helpers/debris";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";

function rock(id: number, size: AsteroidSize, x: number, y: number): Asteroid {
	return createAsteroid(
		id,
		size,
		30,
		{ x, y, velocityX: 20, velocityY: 0 },
		seededRandom(id),
	);
}

function fieldWith(asteroids: Asteroid[]): AsteroidField {
	return {
		width: 1440,
		height: 860,
		holeCenter: { x: 1123, y: 447 },
		asteroids,
		debris: [],
		nextAsteroidId: 10,
		secondsUntilNextSpawn: 1,
		bonusShip: null,
		secondsUntilBonusShip: null,
	};
}

describe("breakAsteroid", () => {
	it.each([
		["large", "medium"],
		["medium", "small"],
	] as const)("breaks a %s rock into two %s rocks", (size, fragmentSize) => {
		const broken = rock(1, size, 300, 300);
		const field = fieldWith([broken, rock(2, "large", 900, 200)]);

		const after = breakAsteroid(field, broken, seededRandom(4));
		const fragments = after.asteroids.filter((asteroid) => asteroid.id !== 2);

		expect(fragments.map((fragment) => fragment.size)).toEqual([
			fragmentSize,
			fragmentSize,
		]);
		expect(fragments.map((fragment) => fragment.id)).toEqual([10, 11]);
	});

	it("turns a small rock into debris only", () => {
		const broken = rock(1, "small", 300, 300);

		const after = breakAsteroid(fieldWith([broken]), broken, seededRandom(4));

		expect(after.asteroids).toEqual([]);
		expect(after.debris.length).toBeGreaterThan(0);
	});

	it("bursts every broken rock into debris where it was", () => {
		const broken = rock(1, "large", 300, 300);

		const after = breakAsteroid(fieldWith([broken]), broken, seededRandom(4));

		expect(after.debris).toHaveLength(16);
		for (const piece of after.debris) {
			expect(piece).toMatchObject({ x: 300, y: 300 });
		}
	});

	it("lets the debris fade away", () => {
		const broken = rock(1, "large", 300, 300);
		const after = breakAsteroid(fieldWith([broken]), broken, seededRandom(4));

		expect(driftDebris(after.debris, 0.5).length).toBeGreaterThan(0);
		expect(driftDebris(after.debris, 1)).toEqual([]);
	});
});

describe("findAsteroidAt", () => {
	it("finds the closest rock under the pointer", () => {
		const field = fieldWith([
			rock(1, "large", 300, 300),
			rock(2, "large", 320, 300),
		]);

		expect(findAsteroidAt(field, { x: 318, y: 300 }, 4)?.id).toBe(2);
	});

	it("finds nothing in empty space", () => {
		const field = fieldWith([rock(1, "large", 300, 300)]);

		expect(findAsteroidAt(field, { x: 600, y: 600 }, 4)).toBeNull();
	});

	it("gives fingers a wider reach than a mouse", () => {
		const field = fieldWith([rock(1, "large", 300, 300)]);
		const besideTheRock = { x: 300 + 30 * 0.92 + 10, y: 300 };

		expect(findAsteroidAt(field, besideTheRock, 4)).toBeNull();
		expect(findAsteroidAt(field, besideTheRock, 14)?.id).toBe(1);
	});
});
