import { describe, expect, it } from "vitest";
import { checkLeaderboardName } from "@/helpers/leaderboard/checkLeaderboardName";

describe("checkLeaderboardName", () => {
	it.each([
		"Bjorn",
		"rock_breaker",
		"Dr. Who",
		"ace-42",
		"Scunthorpe",
		"assassin",
	])("accepts %s", (name) => {
		expect(checkLeaderboardName(name)).toEqual({ isValid: true, name });
	});

	it("trims spaces at the start and end", () => {
		expect(checkLeaderboardName("  Nova  ")).toEqual({
			isValid: true,
			name: "Nova",
		});
	});

	it.each(["", "    "])("rejects the empty name %j", (name) => {
		expect(checkLeaderboardName(name)).toEqual({
			isValid: false,
			problem: "empty",
		});
	});

	it.each(["Björn", "<script>", "rock!", "thirteen_char", 42, null])(
		"rejects %j as not allowed",
		(name) => {
			expect(checkLeaderboardName(name)).toEqual({
				isValid: false,
				problem: "notAllowed",
			});
		},
	);

	it.each(["fuck", "f4ck", "f u c k", "b1tch", "sh1t_head"])(
		"rejects the swear word %s",
		(name) => {
			expect(checkLeaderboardName(name)).toEqual({
				isValid: false,
				problem: "profane",
			});
		},
	);
});
