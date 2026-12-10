import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { storeScore } from "@/actions/helpers/leaderboardScores";
import { saveLeaderboardScore } from "@/actions/saveLeaderboardScore";
import { hashIpAddress } from "@/helpers/leaderboard/hashIpAddress";

vi.mock("next/headers", () => ({
	headers: async () => new Headers({ "x-forwarded-for": "203.0.113.7" }),
}));

vi.mock("@/actions/helpers/leaderboardScores", () => ({
	storeScore: vi.fn(),
}));

const storeScoreMock = vi.mocked(storeScore);
const couldNotSave = "Your score could not be saved. Try again.";

beforeEach(() => {
	vi.stubEnv("LEADERBOARD_IP_HASH_SECRET", "test secret");
	storeScoreMock.mockResolvedValue({ status: "stored", rank: 3 });
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
	storeScoreMock.mockReset();
});

describe("saveLeaderboardScore", () => {
	it("stores the trimmed name with a hash of the IP address and returns the rank", async () => {
		const result = await saveLeaderboardScore("  Nova ", 1_240);

		expect(result).toEqual({ status: "saved", rank: 3 });
		expect(storeScoreMock).toHaveBeenCalledWith({
			name: "Nova",
			score: 1_240,
			ipHash: hashIpAddress("203.0.113.7", "test secret"),
		});
	});

	it.each([
		["", "Please enter a name."],
		["fuck", "Please pick a different name."],
		["<b>Nova</b>", couldNotSave],
	])("rejects the name %j with %j", async (name, message) => {
		const result = await saveLeaderboardScore(name, 1_240);

		expect(result).toEqual({ status: "rejected", message });
		expect(storeScoreMock).not.toHaveBeenCalled();
	});

	it.each([0, 50_001, 12.5, "1240"])("rejects the score %j", async (score) => {
		const result = await saveLeaderboardScore("Nova", score);

		expect(result).toEqual({ status: "rejected", message: couldNotSave });
		expect(storeScoreMock).not.toHaveBeenCalled();
	});

	it("asks the player to wait when this IP address saved within 30 seconds", async () => {
		storeScoreMock.mockResolvedValue({ status: "tooSoon" });

		expect(await saveLeaderboardScore("Nova", 1_240)).toEqual({
			status: "rejected",
			message: "Please wait a moment before saving another score.",
		});
	});

	it("reports a failed save when the database is down", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		storeScoreMock.mockRejectedValue(new Error("connection refused"));

		expect(await saveLeaderboardScore("Nova", 1_240)).toEqual({
			status: "rejected",
			message: couldNotSave,
		});
	});

	it("reports a failed save when the hash secret is missing", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		vi.stubEnv("LEADERBOARD_IP_HASH_SECRET", "");

		expect(await saveLeaderboardScore("Nova", 1_240)).toEqual({
			status: "rejected",
			message: couldNotSave,
		});
		expect(storeScoreMock).not.toHaveBeenCalled();
	});
});
