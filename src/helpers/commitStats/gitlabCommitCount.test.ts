import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fetchGitlabCommitCount } from "@/helpers/commitStats/gitlabCommitCount";

const fetchMock = vi.fn();

const baseUrl = "https://gitlab.example.com";

function pushEvents(...commitCounts: number[]) {
	return commitCounts.map((commitCount) => ({
		action_name: "pushed to",
		push_data: { commit_count: commitCount },
	}));
}

function gitlabAnswers(pages: unknown[][]) {
	fetchMock.mockImplementation(async (url: string) => {
		if (url.endsWith("/api/v4/user")) {
			return Response.json({ created_at: "2023-05-01T00:00:00Z" });
		}
		const page = Number(new URL(url).searchParams.get("page"));
		const nextPage = page < pages.length ? String(page + 1) : "";
		return Response.json(pages[page - 1], {
			headers: { "x-next-page": nextPage },
		});
	});
}

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
	fetchMock.mockReset();
});

describe("fetchGitlabCommitCount", () => {
	it("adds up the commits of every push, page after page", async () => {
		gitlabAnswers([pushEvents(3, 1), pushEvents(5)]);

		const commitCount = await fetchGitlabCommitCount(baseUrl, "gitlab-token");

		expect(commitCount).toEqual({
			total: 9,
			countingSince: new Date("2023-05-01T00:00:00Z"),
		});
	});

	it("counts a push without commits, such as a deleted branch, as zero", async () => {
		gitlabAnswers([[{ action_name: "deleted" }, ...pushEvents(2)]]);

		const commitCount = await fetchGitlabCommitCount(baseUrl, "gitlab-token");

		expect(commitCount.total).toBe(2);
	});

	it("reads the pushes of the token's own account on the given GitLab", async () => {
		gitlabAnswers([pushEvents(1)]);

		await fetchGitlabCommitCount(baseUrl, "gitlab-token");

		const requestedUrls = fetchMock.mock.calls.map(([url]) => url);
		expect(requestedUrls).toEqual([
			"https://gitlab.example.com/api/v4/user",
			"https://gitlab.example.com/api/v4/events?action=pushed&per_page=100&page=1",
		]);
		for (const [, options] of fetchMock.mock.calls) {
			expect(options.headers["PRIVATE-TOKEN"]).toBe("gitlab-token");
			expect(options.cache).toBe("force-cache");
			expect(options.next).toEqual({ revalidate: 86400 });
		}
	});

	it("fails when GitLab rejects the token", async () => {
		fetchMock.mockResolvedValue(
			Response.json({ message: "401 Unauthorized" }, { status: 401 }),
		);

		await expect(fetchGitlabCommitCount(baseUrl, "expired")).rejects.toThrow(
			"gitlab.example.com answered 401.",
		);
	});
});
