import { describe, expect, it } from "vitest";
import {
	type AsteroidField,
	idlePace,
	roundPace,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import type { BonusShip } from "@/components/Hero/components/AsteroidField/helpers/bonusShip";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";
import { stepBonusShip } from "@/components/Hero/components/AsteroidField/helpers/stepBonusShip";

const roundLengthInSeconds = 30;
const frameInSeconds = 1 / 60;

function emptyField(
	bonusShip: BonusShip | null = null,
	secondsUntilBonusShip: number | null = null,
): AsteroidField {
	return {
		width: 1440,
		height: 860,
		holeCenter: { x: 1123, y: 447 },
		asteroids: [],
		debris: [],
		nextAsteroidId: 1,
		secondsUntilNextSpawn: 10,
		bonusShip,
		secondsUntilBonusShip,
	};
}

function countShipsDuringRound(seed: number) {
	const random = seededRandom(seed);
	const frames = Math.round(roundLengthInSeconds / frameInSeconds);
	return Array.from({ length: frames }).reduce<{
		field: AsteroidField;
		launches: number;
	}>(
		({ field, launches }) => {
			const next = stepBonusShip(field, frameInSeconds, roundPace, random);
			const hasLaunched = !field.bonusShip && next.bonusShip !== null;
			return { field: next, launches: launches + (hasLaunched ? 1 : 0) };
		},
		{ field: emptyField(), launches: 0 },
	).launches;
}

describe("stepBonusShip", () => {
	it("never sends a ship outside a round", () => {
		const field = stepBonusShip(emptyField(null, 0), 1, idlePace, Math.random);

		expect(field.bonusShip).toBeNull();
	});

	it("clears a ship that is still flying when the round ends", () => {
		const ship = { x: 600, y: 300, velocityX: 450, velocityY: 0 };

		const field = stepBonusShip(
			emptyField(ship, 5),
			0.1,
			idlePace,
			Math.random,
		);

		expect(field.bonusShip).toBeNull();
		expect(field.secondsUntilBonusShip).toBeNull();
	});

	it("waits a few seconds into a round before the first ship", () => {
		const field = stepBonusShip(emptyField(), 0.1, roundPace, seededRandom(3));

		expect(field.bonusShip).toBeNull();
		expect(field.secondsUntilBonusShip).toBeGreaterThanOrEqual(5);
	});

	it("launches a ship once the wait is over", () => {
		const field = stepBonusShip(
			emptyField(null, 0.05),
			0.1,
			roundPace,
			seededRandom(3),
		);

		expect(field.bonusShip).not.toBeNull();
		expect(field.secondsUntilBonusShip).toBeGreaterThanOrEqual(13);
	});

	it("flies one ship at a time", () => {
		const ship = { x: 600, y: 300, velocityX: 450, velocityY: 0 };

		const field = stepBonusShip(
			emptyField(ship, 0),
			0.1,
			roundPace,
			Math.random,
		);

		expect(field.bonusShip).toEqual({ ...ship, x: 645 });
	});

	it("drops a ship that has flown off the field", () => {
		const ship = { x: 1500, y: 300, velocityX: 450, velocityY: 0 };

		const field = stepBonusShip(
			emptyField(ship, 4),
			0.1,
			roundPace,
			Math.random,
		);

		expect(field.bonusShip).toBeNull();
	});

	it.each([1, 2, 3, 4, 5, 6])(
		"sends one or two ships through a 30-second round (seed %i)",
		(seed) => {
			const launches = countShipsDuringRound(seed);

			expect(launches).toBeGreaterThanOrEqual(1);
			expect(launches).toBeLessThanOrEqual(2);
		},
	);
});
