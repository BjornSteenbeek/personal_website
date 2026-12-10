import { describe, expect, it } from "vitest";
import { planBlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/blackHoleFrame";
import { blackHolePixel } from "@/components/Hero/components/BlackHole/helpers/blackHolePixel";
import { measureBlackHole } from "@/components/Hero/components/BlackHole/helpers/blackHoleShape";
import {
	ditheredShade,
	shadowPixel,
	transparentPixel,
} from "@/components/Hero/components/BlackHole/helpers/holePalette";
import { renderBlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/renderBlackHoleFrame";

const frame = planBlackHoleFrame(572, 572, 1);
const shape = measureBlackHole(572, 572);
const middleColumn = Math.floor(shape.centerX);
const middleRow = Math.floor(shape.centerY);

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

describe("measureBlackHole", () => {
	it("keeps the shadow of the Hero design at its size", () => {
		expect(shape.shadowRadius).toBe(44);
	});

	it("fits the whole glow inside the frame", () => {
		const wideShape = measureBlackHole(800, 300);

		expect(wideShape.glowRadius).toBe(150);
	});
});

describe("blackHolePixel", () => {
	it("draws the shadow in the middle", () => {
		expect(blackHolePixel(shape, frame, middleColumn, middleRow, 0)).toBe(
			shadowPixel,
		);
	});

	it("draws the photon ring just outside the shadow", () => {
		const rowJustAboveShadow = Math.floor(
			shape.centerY - shape.shadowRadius - 1,
		);
		const ringPixel = blackHolePixel(
			shape,
			frame,
			middleColumn,
			rowJustAboveShadow,
			0,
		);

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
			const pixel = pixels[middleRow * frame.columns + column];
			expect(pixel).not.toBe(transparentPixel);
			expect(pixel).not.toBe(shadowPixel);
		}
	});

	it("spreads the dithered glow far beyond the disk", () => {
		const pixels = renderAt(0);
		const glowRow = Math.floor(shape.centerY - shape.glowRadius * 0.8);
		const glowRowPixels = pixels.slice(
			glowRow * frame.columns,
			(glowRow + 1) * frame.columns,
		);

		expect(glowRowPixels.some((pixel) => pixel !== transparentPixel)).toBe(
			true,
		);
	});

	it("turns the disk over time", () => {
		expect(renderAt(1)).not.toEqual(renderAt(0));
	});
});
