import { describe, expect, it } from "vitest";
import {
	type Asteroid,
	createAsteroid,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	type AsteroidField,
	createAsteroidField,
	idlePace,
	roundPace,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";
import { stepAsteroidField } from "@/components/Hero/components/AsteroidField/helpers/stepAsteroidField";

const fieldSize = { width: 1440, height: 860, holeCenter: { x: 1123, y: 447 } };

function asteroidAt(x: number, y: number, id = 1): Asteroid {
	return createAsteroid(
		id,
		"large",
		40,
		{ x, y, velocityX: 0, velocityY: 0 },
		seededRandom(id),
	);
}

function fieldWith(
	asteroids: Asteroid[],
	secondsUntilNextSpawn = 10,
): AsteroidField {
	return {
		...fieldSize,
		asteroids,
		debris: [],
		nextAsteroidId: asteroids.length + 1,
		secondsUntilNextSpawn,
		bonusShip: null,
		secondsUntilBonusShip: null,
	};
}

describe("createAsteroidField", () => {
	it("starts with nine large rocks clear of the black hole", () => {
		const field = createAsteroidField(fieldSize, seededRandom(7));

		expect(field.asteroids).toHaveLength(idlePace.asteroidCount);
		for (const asteroid of field.asteroids) {
			expect(asteroid.size).toBe("large");
			expect(
				Math.hypot(
					asteroid.x - fieldSize.holeCenter.x,
					asteroid.y - fieldSize.holeCenter.y,
				),
			).toBeGreaterThanOrEqual(260);
		}
	});

	it("gives every rock its own id", () => {
		const field = createAsteroidField(fieldSize, seededRandom(7));

		const ids = new Set(field.asteroids.map((asteroid) => asteroid.id));

		expect(ids.size).toBe(idlePace.asteroidCount);
	});
});

describe("stepAsteroidField", () => {
	it("pulls a resting rock towards the black hole", () => {
		const field = fieldWith([asteroidAt(600, 447)]);

		const { field: stepped } = stepAsteroidField(field, 0.05);
		const [asteroid] = stepped.asteroids;

		expect(asteroid.velocityX).toBeGreaterThan(0);
		expect(asteroid.x).toBeGreaterThan(600);
	});

	it("shrinks a rock as it nears the horizon", () => {
		const field = fieldWith([asteroidAt(1123 - 100, 447)]);

		const { field: stepped } = stepAsteroidField(field, 0.01);

		expect(stepped.asteroids[0].scale).toBeLessThan(1);
	});

	it("swallows a rock that crosses the horizon", () => {
		const field = fieldWith([
			asteroidAt(1123 - 40, 447, 1),
			asteroidAt(200, 200, 2),
		]);

		const { field: stepped, swallowedCount } = stepAsteroidField(field, 0.01);

		expect(swallowedCount).toBe(1);
		expect(stepped.asteroids.map((asteroid) => asteroid.id)).toEqual([2]);
	});

	it("brings a rock that drifts off one side back in on the other", () => {
		const field = fieldWith([asteroidAt(-200, 300)]);

		const { field: stepped } = stepAsteroidField(field, 0.01);

		expect(stepped.asteroids[0].x).toBeGreaterThan(fieldSize.width);
	});

	it("sends in a new large rock from the edge once there is room", () => {
		const field = fieldWith([asteroidAt(200, 200)], 0.01);

		const { field: stepped } = stepAsteroidField(
			field,
			0.05,
			idlePace,
			seededRandom(3),
		);
		const newcomer = stepped.asteroids[1];

		expect(stepped.asteroids).toHaveLength(2);
		expect(newcomer.size).toBe("large");
		const isOutsideField =
			newcomer.x < 0 ||
			newcomer.y < 0 ||
			newcomer.x > fieldSize.width ||
			newcomer.y > fieldSize.height;
		expect(isOutsideField).toBe(true);
	});

	it("waits between new rocks", () => {
		const field = fieldWith([asteroidAt(200, 200)], 0.5);

		const { field: stepped } = stepAsteroidField(field, 0.05);

		expect(stepped.asteroids).toHaveLength(1);
	});

	it("keeps at least fourteen rocks coming during a round", () => {
		const nineRocks = Array.from({ length: 9 }, (_, index) =>
			asteroidAt(100 + index * 20, 200, index + 1),
		);
		const field = fieldWith(nineRocks, 0);

		const idle = stepAsteroidField(field, 0.01, idlePace).field;
		const playing = stepAsteroidField(field, 0.01, roundPace).field;

		expect(idle.asteroids).toHaveLength(9);
		expect(playing.asteroids).toHaveLength(10);
	});

	it("sends in new rocks faster during a round", () => {
		const field = fieldWith([asteroidAt(200, 200)], 0);

		const idle = stepAsteroidField(field, 0.01, idlePace).field;
		const playing = stepAsteroidField(field, 0.01, roundPace).field;

		expect(idle.secondsUntilNextSpawn).toBe(0.9);
		expect(playing.secondsUntilNextSpawn).toBe(0.35);
	});
});
