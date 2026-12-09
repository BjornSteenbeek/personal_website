import { describe, expect, it } from "vitest";
import { planBlackHoleFrame } from "@/components/ui/BlackHole/helpers/blackHoleFrame";
import { blackHolePixel } from "@/components/ui/BlackHole/helpers/blackHolePixel";
import { measureBlackHole } from "@/components/ui/BlackHole/helpers/blackHoleShape";
import {
	ditheredShade,
	shadowPixel,
	transparentPixel,
} from "@/components/ui/BlackHole/helpers/holePalette";
import { renderBlackHoleFrame } from "@/components/ui/BlackHole/helpers/renderBlackHoleFrame";

const frame = planBlackHoleFrame(440, 300, 1);
const shape = measureBlackHole(440, 300);

function renderAt(time: number) {
	const pixels = new Uint32Array(frame.columns * frame.rows);
	renderBlackHoleFrame(pixels, frame, time);
	return pixels;
}

describe("planBlackHoleFrame", () => {
	it("covers the whole size with pixels of the given size", () => {
		expect(planBlackHoleFrame(440, 300, 3)).toMatchObject({
			columns: 147,
			rows: 100,
		});
	});
});

describe("ditheredShade", () => {
	it("keeps the shade within the palette", () => {
		expect(ditheredShade(-1, 0, 0)).toBe(0);
		expect(ditheredShade(0, 0, 0)).toBe(0);
		expect(ditheredShade(2, 3, 3)).toBe(8);
	});

	it("dithers the same intensity into neighbouring shades", () => {
		const shades = [0, 1, 2, 3].map((column) => ditheredShade(0.55, column, 0));

		expect(new Set(shades).size).toBeGreaterThan(1);
	});
});

describe("blackHolePixel", () => {
	it("draws the shadow in the middle", () => {
		expect(blackHolePixel(shape, frame, 219, 149, 0)).toBe(shadowPixel);
	});

	it("draws the photon ring just outside the shadow", () => {
		const ringPixel = blackHolePixel(shape, frame, 219, 103, 0);

		expect(ringPixel).not.toBe(transparentPixel);
		expect(ringPixel).not.toBe(shadowPixel);
	});

	it("leaves the corners empty", () => {
		expect(blackHolePixel(shape, frame, 0, 0, 0)).toBe(transparentPixel);
	});
});

describe("renderBlackHoleFrame", () => {
	it("draws the accretion disk on both sides of the shadow", () => {
		const middleOfDisk = (shape.innerDiskRadius + shape.outerDiskRadius) / 2;
		const leftColumn = Math.floor(shape.centerX - middleOfDisk);
		const rightColumn = Math.floor(shape.centerX + middleOfDisk);
		const pixels = renderAt(0);

		for (const column of [leftColumn, rightColumn]) {
			const pixel = pixels[150 * frame.columns + column];
			expect(pixel).not.toBe(transparentPixel);
			expect(pixel).not.toBe(shadowPixel);
		}
	});

	it("turns the disk over time", () => {
		expect(renderAt(1)).not.toEqual(renderAt(0));
	});

	it("fades the glow out before the edges, so the frame has no visible border", () => {
		const pixels = renderAt(0);
		const lastRow = frame.rows - 1;
		const lastColumn = frame.columns - 1;
		const borderPixels = [
			...pixels.slice(0, frame.columns),
			...pixels.slice(lastRow * frame.columns),
			...Array.from(
				{ length: frame.rows },
				(_, row) => pixels[row * frame.columns],
			),
			...Array.from(
				{ length: frame.rows },
				(_, row) => pixels[row * frame.columns + lastColumn],
			),
		];

		expect(borderPixels.every((pixel) => pixel === transparentPixel)).toBe(
			true,
		);
	});
});
