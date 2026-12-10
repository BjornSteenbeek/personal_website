import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchCommitStats } from "@/helpers/github/fetchCommitStats";

const fetchMock = vi.fn();

const now = new Date("2026-12-10T00:00:00Z");

function githubAnswers(user: unknown, commitSearch: unknown) {
	fetchMock.mockImplementation(async (url: string) =>
		Response.json(url.includes("/search/commits") ? commitSearch : user),
	);
}

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
	fetchMock.mockReset();
});

describe("fetchCommitStats", () => {
	it("counts the public commits and averages them over the days since the account was created", async () => {
		githubAnswers({ created_at: "2026-11-30T00:00:00Z" }, { total_count: 25 });

		expect(await fetchCommitStats(now)).toEqual({
			total: 25,
			averagePerDay: 2.5,
		});
	});

	it("asks GitHub about the BjornSteenbeek account", async () => {
		githubAnswers({ created_at: "2018-09-25T07:48:22Z" }, { total_count: 64 });

		await fetchCommitStats(now);

		const requestedUrls = fetchMock.mock.calls.map(([url]) => url);
		expect(requestedUrls).toEqual([
			"https://api.github.com/users/BjornSteenbeek",
			"https://api.github.com/search/commits?q=author:BjornSteenbeek&per_page=1",
		]);
	});

	it("keeps every GitHub answer for a day", async () => {
		githubAnswers({ created_at: "2018-09-25T07:48:22Z" }, { total_count: 64 });

		await fetchCommitStats(now);

		for (const [, options] of fetchMock.mock.calls) {
			expect(options.next).toEqual({ revalidate: 86400 });
		}
	});

	it("returns null when GitHub can't be reached", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		fetchMock.mockRejectedValue(new TypeError("fetch failed"));

		expect(await fetchCommitStats(now)).toBeNull();
	});

	it("returns null when the rate limit is hit", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		fetchMock.mockResolvedValue(
			Response.json({ message: "API rate limit exceeded" }, { status: 403 }),
		);

		expect(await fetchCommitStats(now)).toBeNull();
	});

	it("returns null when GitHub sends something unexpected", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		githubAnswers({ created_at: "not a date" }, { total_count: 64 });

		expect(await fetchCommitStats(now)).toBeNull();
	});
});
