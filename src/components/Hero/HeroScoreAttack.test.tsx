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
} from "@/components/Hero/helpers/fakeBrowser";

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
});
