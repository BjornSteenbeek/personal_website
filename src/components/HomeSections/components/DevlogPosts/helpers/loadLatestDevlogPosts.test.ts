import { afterEach, describe, expect, it, vi } from "vitest";
import { loadLatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/loadLatestDevlogPosts";
import { readLatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/readLatestDevlogPosts";

vi.mock("next/server", () => ({
	connection: async () => undefined,
}));

vi.mock(
	"@/components/HomeSections/components/DevlogPosts/helpers/readLatestDevlogPosts",
	() => ({ readLatestDevlogPosts: vi.fn() }),
);

const readLatestDevlogPostsMock = vi.mocked(readLatestDevlogPosts);

afterEach(() => {
	vi.restoreAllMocks();
	readLatestDevlogPostsMock.mockReset();
});

describe("loadLatestDevlogPosts", () => {
	it("returns the posts read from the database", async () => {
		readLatestDevlogPostsMock.mockResolvedValue([]);

		expect(await loadLatestDevlogPosts()).toEqual({
			status: "loaded",
			posts: [],
		});
	});

	it("reports the posts as unavailable when the database cannot be read", async () => {
		vi.spyOn(console, "error").mockImplementation(() => undefined);
		readLatestDevlogPostsMock.mockRejectedValue(
			new Error("connection refused"),
		);

		expect(await loadLatestDevlogPosts()).toEqual({ status: "unavailable" });
	});
});
