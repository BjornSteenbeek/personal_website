import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { Hero } from "@/components/Hero/Hero";
import {
	fakeAnimationFrames,
	fakeFieldSize,
	fakeReducedMotionPreference,
} from "@/components/Hero/helpers/fakeBrowser";

vi.mock("@/actions/saveLeaderboardScore", () => ({
	saveLeaderboardScore: vi.fn(),
}));

const topScores = [
	{ id: 4, name: "Nova", score: 4_200 },
	{ id: 9, name: "Orbit", score: 1_240 },
	{ id: 2, name: "Comet", score: 980 },
	{ id: 7, name: "Dust", score: 20 },
];

function answerWith(response: Response | Promise<never>) {
	const fetchMock = vi.fn(() => Promise.resolve(response));
	vi.stubGlobal("fetch", fetchMock);
	return fetchMock;
}

function renderHero() {
	render(
		<ChakraProvider>
			<Hero />
		</ChakraProvider>,
	);
}

function button(name: string) {
	return screen.getByRole<HTMLButtonElement>("button", { name });
}

function leaderboard() {
	return screen.getByRole("dialog", { name: "Leaderboard" });
}

async function openLeaderboard() {
	await act(async () => {
		fireEvent.click(button("Leaderboard"));
	});
}

beforeEach(() => {
	vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
	fakeReducedMotionPreference(false);
	fakeFieldSize(1440, 860);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("leaderboard panel", () => {
	it("opens from the hero and shows the top scores with rank, name and score", async () => {
		const fetchMock = answerWith(Response.json({ entries: topScores }));
		renderHero();

		await openLeaderboard();

		expect(fetchMock).toHaveBeenCalledWith(
			"/api/leaderboard",
			expect.objectContaining({ cache: "no-store" }),
		);
		expect(button("Leaderboard").getAttribute("aria-expanded")).toBe("true");
		const rows = within(leaderboard()).getAllByRole("listitem");
		expect(rows.map((row) => row.textContent)).toEqual([
			"01Nova4,200",
			"02Orbit1,240",
			"03Comet980",
			"04Dust20",
		]);
	});

	it("moves the hero text out of the way while it is open", async () => {
		answerWith(Response.json({ entries: topScores }));
		renderHero();

		await openLeaderboard();

		expect(screen.getByTestId("hero-text").getAttribute("aria-hidden")).toBe(
			"true",
		);
	});

	it("closes with the close button and with the Leaderboard button", async () => {
		answerWith(Response.json({ entries: topScores }));
		renderHero();

		await openLeaderboard();
		fireEvent.click(button("Close leaderboard"));

		expect(screen.queryByRole("dialog")).toBeNull();

		await openLeaderboard();
		await openLeaderboard();

		expect(screen.queryByRole("dialog")).toBeNull();
		expect(button("Leaderboard").getAttribute("aria-expanded")).toBe("false");
	});

	it("says there are no scores yet when nobody has saved one", async () => {
		answerWith(Response.json({ entries: [] }));
		renderHero();

		await openLeaderboard();

		expect(leaderboard().textContent).toContain(
			"No scores yet. Start a round and set the first one.",
		);
	});

	it.each([
		[
			"the server answers with an error",
			() => answerWith(new Response(null, { status: 503 })),
		],
		[
			"the server cannot be reached",
			() => answerWith(Promise.reject(new TypeError("Failed to fetch"))),
		],
	])("says the leaderboard is unavailable when %s", async (_, answer) => {
		answer();
		renderHero();

		await openLeaderboard();

		expect(leaderboard().textContent).toContain(
			"The leaderboard is unavailable right now. Try again later.",
		);
		expect(
			within(leaderboard()).getByRole("button", { name: "Start game" }),
		).toBeDefined();
	});

	it("cannot be opened while a round runs", () => {
		answerWith(Response.json({ entries: topScores }));
		renderHero();

		fireEvent.click(button("Start game"));

		expect(button("Leaderboard").disabled).toBe(true);
	});

	it("starts a round from the panel and closes it", async () => {
		answerWith(Response.json({ entries: topScores }));
		renderHero();

		await openLeaderboard();
		fireEvent.click(
			within(leaderboard()).getByRole("button", { name: "Start game" }),
		);

		expect(screen.queryByRole("dialog", { name: "Leaderboard" })).toBeNull();
		expect(button("Stop round")).toBeDefined();
	});

	it("replaces the Time's up screen when opened after a round", async () => {
		answerWith(Response.json({ entries: topScores }));
		const animationFrames = fakeAnimationFrames();
		renderHero();
		fireEvent.click(button("Start game"));
		act(() => animationFrames.runFrames(2_000));

		expect(screen.getByRole("dialog", { name: "Time's up" })).toBeDefined();

		await openLeaderboard();

		expect(screen.queryByRole("dialog", { name: "Time's up" })).toBeNull();
		expect(leaderboard()).toBeDefined();
	});
});
