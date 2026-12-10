import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { DevlogPostList } from "@/components/HomeSections/components/DevlogPosts/components/DevlogPostList";
import type {
	DevlogPost,
	LatestDevlogPosts,
} from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPost";

function devlogPost(overrides: Partial<DevlogPost>): DevlogPost {
	return {
		number: 1,
		slug: "making-the-black-hole-pull",
		title: "Making the black hole pull",
		publishedOn: new Date("2026-11-10T00:00:00Z"),
		excerpt: "How the gravity well works.",
		tags: ["physics"],
		coverImageUrl: null,
		readingMinutes: 5,
		...overrides,
	};
}

const newestPost = devlogPost({
	number: 3,
	slug: "a-30-second-score-attack-on-my-homepage",
	title: "A 30-second score attack on my homepage",
	publishedOn: new Date("2026-12-08T00:00:00Z"),
	excerpt: "Turning the hero into a tiny game.",
	tags: ["gamedev", "web"],
	coverImageUrl: "/devlog/score-attack.png",
	readingMinutes: 6,
});
const olderPost = devlogPost({});

function renderDevlogPostList(latestPosts: LatestDevlogPosts) {
	render(
		<ChakraProvider>
			<DevlogPostList latestPosts={latestPosts} />
		</ChakraProvider>,
	);
}

function cards() {
	return screen.getAllByRole("article");
}

afterEach(cleanup);

describe("DevlogPostList", () => {
	it("shows a card for every post, in the given order", () => {
		renderDevlogPostList({ status: "loaded", posts: [newestPost, olderPost] });

		expect(
			cards().map(
				(card) => within(card).getByRole("heading", { level: 3 }).textContent,
			),
		).toEqual([
			"A 30-second score attack on my homepage",
			"Making the black hole pull",
		]);
	});

	it("shows the number, date, excerpt, tags and read time on a card", () => {
		renderDevlogPostList({ status: "loaded", posts: [newestPost] });
		const [card] = cards();

		expect(within(card).getByText("Devlog · #03")).toBeDefined();
		expect(
			within(card).getByText("8 December 2026").getAttribute("datetime"),
		).toBe("2026-12-08");
		expect(
			within(card).getByText("Turning the hero into a tiny game."),
		).toBeDefined();
		expect(
			within(within(card).getByRole("list", { name: "Tags" }))
				.getAllByRole("listitem")
				.map((tag) => tag.textContent),
		).toEqual(["#gamedev", "#web"]);
		expect(within(card).getByText("6 min read")).toBeDefined();
	});

	it("marks only the first post as new", () => {
		renderDevlogPostList({ status: "loaded", posts: [newestPost, olderPost] });
		const [firstCard, secondCard] = cards();

		expect(within(firstCard).queryByText("New")).not.toBeNull();
		expect(within(secondCard).queryByText("New")).toBeNull();
	});

	it("links each card to its post page", () => {
		renderDevlogPostList({ status: "loaded", posts: [newestPost, olderPost] });

		expect(
			screen
				.getAllByRole("link", { name: /^Read post/ })
				.map((link) => link.getAttribute("href")),
		).toEqual([
			"/devlog/a-30-second-score-attack-on-my-homepage",
			"/devlog/making-the-black-hole-pull",
		]);
	});

	it("shows the cover image, or a placeholder when a post has none", () => {
		renderDevlogPostList({ status: "loaded", posts: [newestPost, olderPost] });
		const [cardWithCover, cardWithoutCover] = cards();

		expect(cardWithCover.querySelector("img")?.getAttribute("src")).toBe(
			"/devlog/score-attack.png",
		);
		expect(cardWithoutCover.querySelector("img")).toBeNull();
		expect(
			within(cardWithoutCover).getByTestId("devlog-cover-placeholder"),
		).toBeDefined();
	});

	it("says the first post is coming soon when there are no posts", () => {
		renderDevlogPostList({ status: "loaded", posts: [] });

		expect(screen.getByText("First post coming soon.")).toBeDefined();
		expect(screen.queryAllByRole("article")).toHaveLength(0);
	});

	it("says the devlogs could not be loaded when the database is unavailable", () => {
		renderDevlogPostList({ status: "unavailable" });

		expect(
			screen.getByText("Devlogs could not be loaded, try again later."),
		).toBeDefined();
	});
});
