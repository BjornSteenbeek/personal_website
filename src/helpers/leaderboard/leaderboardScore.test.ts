import { describe, expect, it } from "vitest";
import { isSavableScore } from "@/helpers/leaderboard/leaderboardScore";

describe("isSavableScore", () => {
	it.each([1, 2_500, 50_000])("accepts %i", (score) => {
		expect(isSavableScore(score)).toBe(true);
	});

	it.each([
		0,
		-20,
		50_001,
		12.5,
		Number.NaN,
		Number.POSITIVE_INFINITY,
		"200",
		null,
		undefined,
	])("rejects %s", (score) => {
		expect(isSavableScore(score)).toBe(false);
	});
});
