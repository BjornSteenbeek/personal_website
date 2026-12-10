import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { Hero } from "@/components/Hero/Hero";
import {
	fakeAnimationFrames,
	fakeFieldSize,
	fakeReducedMotionPreference,
	switchPageVisibility,
} from "@/components/Hero/helpers/fakeBrowser";

const rockPosition = { clientX: 144, clientY: 86 };
const framesPerSecond = 62.5;

function framesFor(seconds: number) {
	return 1 + Math.ceil(seconds * framesPerSecond);
}

function renderHero() {
	render(
		<ChakraProvider>
			<Hero />
		</ChakraProvider>,
	);
}

function button(name: string) {
	return screen.getByRole("button", { name });
}

function hud() {
	return screen.getByRole("group", { name: "Score attack" });
}

function asteroidCanvas() {
	const canvas = screen.getByTestId("asteroid-field").querySelector("canvas");
	if (!canvas) {
		throw new Error("The asteroid field has no canvas");
	}
	return canvas;
}

function breakRocks(count: number) {
	for (let hit = 0; hit < count; hit++) {
		fireEvent.pointerDown(asteroidCanvas(), rockPosition);
	}
}

function asteroidStatus() {
	return screen.getByTestId("asteroid-status");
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

describe("score attack round", () => {
	it("turns Start game into Stop round while a round runs", () => {
		renderHero();

		fireEvent.click(button("Start game"));

		expect(button("Stop round")).toBeDefined();
		expect(screen.queryByRole("button", { name: "Start game" })).toBeNull();
		expect(asteroidStatus().textContent).toContain(
			"Break as many rocks as you can",
		);
	});

	it("hides the pause button while a round runs", () => {
		renderHero();

		fireEvent.click(button("Start game"));

		expect(screen.queryByRole("button", { name: /asteroids/ })).toBeNull();

		fireEvent.click(button("Stop round"));

		expect(button("Pause asteroids")).toBeDefined();
	});

	it("goes straight back to the normal hero when the round is stopped", () => {
		renderHero();

		fireEvent.click(button("Start game"));
		fireEvent.click(button("Stop round"));

		expect(button("Start game")).toBeDefined();
		expect(asteroidStatus().textContent).toContain("Click a rock to break it");
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("stops the round when Esc is pressed", () => {
		renderHero();

		fireEvent.click(button("Start game"));
		fireEvent.keyDown(document, { key: "Escape" });

		expect(button("Start game")).toBeDefined();
		expect(screen.queryByRole("dialog")).toBeNull();
	});

	it("ignores Esc when no round runs", () => {
		renderHero();

		fireEvent.keyDown(document, { key: "Escape" });

		expect(button("Start game")).toBeDefined();
	});

	it("moves the asteroids during a round even when they were paused", () => {
		fakeReducedMotionPreference(true);
		const { pendingFrameCount } = fakeAnimationFrames();
		renderHero();

		expect(pendingFrameCount()).toBe(0);

		fireEvent.click(button("Start game"));

		expect(pendingFrameCount()).toBe(3);

		act(() => {
			fireEvent.click(button("Stop round"));
		});

		expect(pendingFrameCount()).toBe(0);
		expect(button("Resume asteroids")).toBeDefined();
	});

	describe("HUD", () => {
		it("shows the score, the time left and how rocks score", () => {
			renderHero();

			expect(screen.queryByTestId("score-attack-hud")).toBeNull();

			fireEvent.click(button("Start game"));

			expect(hud().textContent).toContain("Score");
			expect(hud().textContent).toContain("00000");
			expect(hud().textContent).toContain("Time30s");
			expect(hud().textContent).toContain(
				"Large 20 · Medium 50 · Small 100. Quick hits build a combo.",
			);
			expect(hud().textContent).not.toContain("Combo");
		});

		it("scores a broken large rock as 20 points", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			renderHero();

			fireEvent.click(button("Start game"));
			breakRocks(1);

			expect(hud().textContent).toContain("00020");
		});

		it("does not score rocks broken outside a round", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			renderHero();

			breakRocks(2);
			fireEvent.click(button("Start game"));

			expect(hud().textContent).toContain("00000");
		});

		it("shows the combo from ×2 and drops it after 1.2 seconds without a hit", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			const { runFrames } = fakeAnimationFrames();
			renderHero();

			fireEvent.click(button("Start game"));
			breakRocks(3);

			expect(hud().textContent).not.toContain("Combo");

			breakRocks(1);

			expect(hud().textContent).toContain("Combo ×2");
			expect(hud().textContent).toContain("00100");

			act(() => runFrames(framesFor(1.25)));

			expect(hud().textContent).not.toContain("Combo");
		});

		it("counts the time down", () => {
			const { runFrames } = fakeAnimationFrames();
			renderHero();

			fireEvent.click(button("Start game"));
			act(() => runFrames(framesFor(2.1)));

			expect(hud().textContent).toContain("Time28s");
		});

		it("stops the time while the tab is hidden and carries on when back", () => {
			const { runFrames } = fakeAnimationFrames();
			renderHero();

			fireEvent.click(button("Start game"));
			act(() => runFrames(framesFor(2.1)));
			act(() => switchPageVisibility("hidden"));
			act(() => runFrames(framesFor(20)));

			expect(hud().textContent).toContain("Time28s");

			act(() => switchPageVisibility("visible"));
			act(() => runFrames(framesFor(1)));

			expect(hud().textContent).toContain("Time27s");
		});

		it("ends the round when the 30 seconds are up", () => {
			const { runFrames } = fakeAnimationFrames();
			renderHero();

			fireEvent.click(button("Start game"));
			act(() => runFrames(framesFor(30.1)));

			expect(screen.queryByTestId("score-attack-hud")).toBeNull();
			expect(button("Start game")).toBeDefined();
		});
	});
});
