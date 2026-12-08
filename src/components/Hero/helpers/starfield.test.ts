import { describe, expect, it } from "vitest";
import { createStarfield } from "@/components/Hero/helpers/starfield";

function percentageValue(percentage: string) {
	return Number.parseFloat(percentage);
}

describe("createStarfield", () => {
	it("creates the requested number of stars", () => {
		expect(createStarfield(130)).toHaveLength(130);
	});

	it("places the stars at the same positions every time", () => {
		expect(createStarfield(130)).toEqual(createStarfield(130));
	});

	it("spreads the stars over the whole hero", () => {
		const stars = createStarfield(130);
		const lefts = stars.map((star) => percentageValue(star.left));
		const tops = stars.map((star) => percentageValue(star.top));

		expect(Math.min(...lefts)).toBeGreaterThanOrEqual(0);
		expect(Math.max(...lefts)).toBeLessThan(100);
		expect(Math.min(...tops)).toBeGreaterThanOrEqual(0);
		expect(Math.max(...tops)).toBeLessThan(100);
		expect(new Set(stars.map((star) => star.left)).size).toBeGreaterThan(100);
	});

	it("draws small pixel stars with a dim to bright opacity", () => {
		const stars = createStarfield(130);

		for (const star of stars) {
			expect(["2px", "3px"]).toContain(star.size);
			expect(star.opacity).toBeGreaterThanOrEqual(0.2);
			expect(star.opacity).toBeLessThanOrEqual(0.8);
		}
	});
});
