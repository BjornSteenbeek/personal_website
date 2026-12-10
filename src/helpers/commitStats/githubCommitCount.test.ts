import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	fetchGithubCommitCount,
	yearlyCommitContributionsQuery,
	yearsFrom,
} from "@/helpers/commitStats/githubCommitCount";

const fetchMock = vi.fn();

const now = new Date("2026-12-10T00:00:00Z");

function sentQuery(callIndex: number) {
	const [, options] = fetchMock.mock.calls[callIndex];
	return JSON.parse(options.body).query;
}

function githubAnswers(...answers: unknown[]) {
	for (const answer of answers) {
		fetchMock.mockResolvedValueOnce(Response.json(answer));
	}
}

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
	fetchMock.mockReset();
});

describe("yearsFrom", () => {
	it("lists every year from the first to the last", () => {
		expect(yearsFrom(2024, 2026)).toEqual([2024, 2025, 2026]);
	});
});

describe("yearlyCommitContributionsQuery", () => {
	it("asks for each past year in full and the current year until now", () => {
		expect(yearlyCommitContributionsQuery([2025, 2026], 2026)).toBe(
			'{ viewer { year2025: contributionsCollection(from: "2025-01-01T00:00:00Z", to: "2025-12-31T23:59:59Z") { totalCommitContributions } year2026: contributionsCollection(from: "2026-01-01T00:00:00Z") { totalCommitContributions } } }',
		);
	});
});

describe("fetchGithubCommitCount", () => {
	it("adds up the commit contributions of every year since the account was created", async () => {
		githubAnswers(
			{ data: { viewer: { createdAt: "2025-03-01T00:00:00Z" } } },
			{
				data: {
					viewer: {
						year2025: { totalCommitContributions: 300 },
						year2026: { totalCommitContributions: 120 },
					},
				},
			},
		);

		const commitCount = await fetchGithubCommitCount("personal-token", now);

		expect(commitCount).toEqual({
			total: 420,
			countingSince: new Date("2025-03-01T00:00:00Z"),
		});
		expect(sentQuery(1)).toContain("year2025:");
		expect(sentQuery(1)).toContain("year2026:");
	});

	it("asks as the token's own account, so private repositories count too", async () => {
		githubAnswers(
			{ data: { viewer: { createdAt: "2026-01-01T00:00:00Z" } } },
			{ data: { viewer: { year2026: { totalCommitContributions: 1 } } } },
		);

		await fetchGithubCommitCount("personal-token", now);

		const [url, options] = fetchMock.mock.calls[0];
		expect(url).toBe("https://api.github.com/graphql");
		expect(options.headers.Authorization).toBe("bearer personal-token");
		expect(sentQuery(0)).toBe("{ viewer { createdAt } }");
	});

	it("keeps every GitHub answer for a day", async () => {
		githubAnswers(
			{ data: { viewer: { createdAt: "2026-01-01T00:00:00Z" } } },
			{ data: { viewer: { year2026: { totalCommitContributions: 1 } } } },
		);

		await fetchGithubCommitCount("personal-token", now);

		for (const [, options] of fetchMock.mock.calls) {
			expect(options.cache).toBe("force-cache");
			expect(options.next).toEqual({ revalidate: 86400 });
		}
	});

	it("fails when GitHub rejects the token", async () => {
		fetchMock.mockResolvedValue(
			Response.json({ message: "Bad credentials" }, { status: 401 }),
		);

		await expect(fetchGithubCommitCount("expired", now)).rejects.toThrow(
			"api.github.com answered 401.",
		);
	});

	it("fails when GitHub answers the query with errors", async () => {
		githubAnswers({ errors: [{ message: "Something went wrong" }] });

		await expect(fetchGithubCommitCount("personal-token", now)).rejects.toThrow(
			"GitHub refused the query: Something went wrong",
		);
	});
});
