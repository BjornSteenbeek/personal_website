import { describe, expect, it } from "vitest";
import { keepAllowedNameCharacters } from "@/helpers/leaderboard/leaderboardNameCharacters";

describe("keepAllowedNameCharacters", () => {
	it("drops characters that are not allowed", () => {
		expect(keepAllowedNameCharacters("Björn <3!")).toBe("Bjrn 3");
	});

	it("cuts the name off at 12 characters", () => {
		expect(keepAllowedNameCharacters("abcdefghijklmnop")).toBe("abcdefghijkl");
	});
});
