import { afterEach, describe, expect, it, vi } from "vitest";
import { readTopScores } from "@/actions/helpers/leaderboardScores";
import { GET } from "@/app/api/leaderboard/route";

vi.mock("@/actions/helpers/leaderboardScores", () => ({
	readTopScores: vi.fn(),
}));

const readTopScoresMock = vi.mocked(readTopScores);

afterEach(() => {
	vi.restoreAllMocks();
	readTopScoresMock.mockReset();
});

describe("GET /api/leaderboard", () => {
	it("returns the top scores", async () => {
		const entries = [
			{ id: 7, name: "Nova", score: 4_200 },
			{ id: 3, name: "Orbit", score: 1_240 },
		];
		readTopScoresMock.mockResolvedValue(entries);

		const response = await GET();

		expect(response.status).toBe(200);
		expect(await response.json()).toEqual({ entries });
	});

	it("answers 503 when the database is down", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		readTopScoresMock.mockRejectedValue(new Error("connection refused"));

		const response = await GET();

		expect(response.status).toBe(503);
	});
});
