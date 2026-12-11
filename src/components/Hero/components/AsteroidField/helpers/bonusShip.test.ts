import { describe, expect, it } from "vitest";
import {
	type BonusShip,
	flyBonusShip,
	hasLeftField,
	isBonusShipAt,
	launchBonusShip,
} from "@/components/Hero/components/AsteroidField/helpers/bonusShip";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";

const fieldSize = { width: 1440, height: 860, holeCenter: { x: 1123, y: 447 } };

const fastestAsteroidSpeed = 300;

function shipAt(x: number, y: number, velocityX = 450): BonusShip {
	return { x, y, velocityX, velocityY: 0 };
}

describe("launchBonusShip", () => {
	it.each([1, 2, 3, 4, 5, 6, 7, 8])(
		"starts outside a side edge and flies into the field (seed %i)",
		(seed) => {
			const ship = launchBonusShip(fieldSize, seededRandom(seed));

			const isLeftOfField = ship.x < 0 && ship.velocityX > 0;
			const isRightOfField = ship.x > fieldSize.width && ship.velocityX < 0;
			expect(isLeftOfField || isRightOfField).toBe(true);
			expect(ship.y).toBeGreaterThan(0);
			expect(ship.y).toBeLessThan(fieldSize.height);
		},
	);

	it.each([1, 2, 3, 4, 5, 6, 7, 8])(
		"flies faster than any asteroid can (seed %i)",
		(seed) => {
			const ship = launchBonusShip(fieldSize, seededRandom(seed));

			expect(Math.hypot(ship.velocityX, ship.velocityY)).toBeGreaterThan(
				fastestAsteroidSpeed,
			);
		},
	);
});

describe("flyBonusShip", () => {
	it("moves in a straight line at its own speed", () => {
		const ship = { x: 100, y: 200, velocityX: 400, velocityY: -50 };

		const flown = flyBonusShip(ship, 0.5);

		expect(flown).toEqual({ x: 300, y: 175, velocityX: 400, velocityY: -50 });
	});
});

describe("hasLeftField", () => {
	it("keeps a ship that is still on its way in", () => {
		expect(hasLeftField(shipAt(-40, 300), fieldSize)).toBe(false);
	});

	it("lets a ship go once it is past the far edge", () => {
		expect(hasLeftField(shipAt(fieldSize.width + 100, 300), fieldSize)).toBe(
			true,
		);
		expect(hasLeftField(shipAt(-100, 300, -450), fieldSize)).toBe(true);
	});

	it("lets a ship go once it drifts past the top or bottom", () => {
		expect(hasLeftField(shipAt(600, -100), fieldSize)).toBe(true);
		expect(hasLeftField(shipAt(600, fieldSize.height + 100), fieldSize)).toBe(
			true,
		);
	});
});

describe("isBonusShipAt", () => {
	it("finds the ship under a point on its hull", () => {
		expect(isBonusShipAt(shipAt(500, 300), { x: 512, y: 305 }, 0)).toBe(true);
	});

	it("misses a point away from the ship", () => {
		expect(isBonusShipAt(shipAt(500, 300), { x: 560, y: 300 }, 4)).toBe(false);
	});
});
