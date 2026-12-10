import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CommitSource } from "@/helpers/commitStats/commitSources";
import { fetchCommitStats } from "@/helpers/commitStats/fetchCommitStats";

const now = new Date("2026-12-10T00:00:00Z");

function sourceCounting(total: number, countingSince: string): CommitSource {
	return {
		name: `source with ${total} commits`,
		countCommits: async () => ({
			total,
			countingSince: new Date(countingSince),
		}),
	};
}

const failingSource: CommitSource = {
	name: "a source that is down",
	countCommits: async () => {
		throw new TypeError("fetch failed");
	},
};

beforeEach(() => {
	vi.spyOn(console, "error").mockImplementation(() => {});
	vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
	vi.restoreAllMocks();
});

describe("fetchCommitStats", () => {
	it("combines the commits of every configured source", async () => {
		const stats = await fetchCommitStats(now, [
			sourceCounting(20, "2026-11-30T00:00:00Z"),
			sourceCounting(5, "2026-12-05T00:00:00Z"),
		]);

		expect(stats).toEqual({ total: 25, averagePerDay: 2.5 });
	});

	it("returns null when no source has a token", async () => {
		expect(await fetchCommitStats(now, [])).toBeNull();
	});

	it("returns null instead of a too low total when one source fails", async () => {
		const stats = await fetchCommitStats(now, [
			sourceCounting(20, "2026-11-30T00:00:00Z"),
			failingSource,
		]);

		expect(stats).toBeNull();
	});

	it("names the source that failed in the log", async () => {
		await fetchCommitStats(now, [failingSource]);

		const [, error] = vi.mocked(console.error).mock.calls[0];
		expect(String(error)).toContain("a source that is down");
	});
});
