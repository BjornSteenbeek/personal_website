import { afterEach, describe, expect, it, vi } from "vitest";
import { createAsteroid } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { createAsteroidPainter } from "@/components/Hero/components/AsteroidField/helpers/createAsteroidPainter";
import { seededRandom } from "@/components/Hero/components/AsteroidField/helpers/seededRandom";
import { fakeCanvasContext } from "@/components/Hero/helpers/fakeBrowser";

const pixelSize = 3;

function fieldWithOneRockAt(x: number, y: number): AsteroidField {
	return {
		width: 300,
		height: 150,
		holeCenter: { x: 250, y: 75 },
		asteroids: [
			createAsteroid(
				1,
				"large",
				40,
				{ x, y, velocityX: 0, velocityY: 0 },
				seededRandom(1),
			),
		],
		debris: [],
		nextAsteroidId: 2,
		secondsUntilNextSpawn: 1,
		bonusShip: null,
		secondsUntilBonusShip: null,
	};
}

function pixelAt(frame: Uint32Array, x: number, y: number) {
	const columns = 300 / pixelSize;
	return frame[Math.floor(y / pixelSize) * columns + Math.floor(x / pixelSize)];
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe("createAsteroidPainter", () => {
	it("draws one canvas pixel per pixel size", () => {
		fakeCanvasContext();
		const canvas = document.createElement("canvas");

		createAsteroidPainter(canvas, { width: 300, height: 150 }, pixelSize);

		expect(canvas.width).toBe(100);
		expect(canvas.height).toBe(50);
		expect(canvas.style.width).toBe("300px");
	});

	it("paints a rock where it is and leaves the rest of the field clear", () => {
		const { paintedFrames } = fakeCanvasContext();
		const paint = createAsteroidPainter(
			document.createElement("canvas"),
			{ width: 300, height: 150 },
			pixelSize,
		);

		paint({ field: fieldWithOneRockAt(80, 75), hoveredAsteroidId: null });
		const [frame] = paintedFrames;

		expect(pixelAt(frame, 80, 75)).not.toBe(0);
		expect(pixelAt(frame, 250, 20)).toBe(0);
	});

	it("paints a flying bonus ship where it is", () => {
		const { paintedFrames } = fakeCanvasContext();
		const paint = createAsteroidPainter(
			document.createElement("canvas"),
			{ width: 300, height: 150 },
			pixelSize,
		);
		const bonusShip = { x: 200, y: 40, velocityX: -450, velocityY: 0 };

		paint({
			field: { ...fieldWithOneRockAt(80, 75), bonusShip },
			hoveredAsteroidId: null,
		});
		const [frame] = paintedFrames;

		expect(pixelAt(frame, 200, 40)).not.toBe(0);
		expect(pixelAt(frame, 250, 120)).toBe(0);
	});

	it("paints nothing without a canvas context", () => {
		vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
		const paint = createAsteroidPainter(
			document.createElement("canvas"),
			{ width: 300, height: 150 },
			pixelSize,
		);

		expect(() =>
			paint({ field: fieldWithOneRockAt(80, 75), hoveredAsteroidId: null }),
		).not.toThrow();
	});
});
