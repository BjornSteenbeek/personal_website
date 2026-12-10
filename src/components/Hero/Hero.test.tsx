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

function renderHero() {
	render(
		<ChakraProvider>
			<Hero />
		</ChakraProvider>,
	);
	return screen.getByRole("region", {
		name: "I build games that pull you in.",
	});
}

beforeEach(() => {
	vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

function asteroidStatus() {
	return screen.getByTestId("asteroid-status");
}

function asteroidCanvas() {
	const canvas = screen.getByTestId("asteroid-field").querySelector("canvas");
	if (!canvas) {
		throw new Error("The asteroid field has no canvas");
	}
	return canvas;
}

describe("Hero", () => {
	it("introduces Björn with the eyebrow, heading and intro text", () => {
		const hero = renderHero();

		expect(
			within(hero).getByText(
				"Fullstack developer by day · Game developer at night",
			),
		).toBeDefined();
		expect(within(hero).getByRole("heading", { level: 1 }).textContent).toBe(
			"I build games that pull you in.",
		);
		expect(hero.textContent).toContain(
			"and at night I'm making a space horror game in 3D.",
		);
	});

	it("leaves the game name placeholder out of the text", () => {
		const hero = renderHero();

		expect(hero.textContent).not.toContain("[GAME NAME]");
	});

	it.each([
		["Read the devlog", "#devlog"],
		["About me", "#about"],
	])("links %s to %s", (name, href) => {
		const hero = renderHero();

		expect(within(hero).getByRole("link", { name }).getAttribute("href")).toBe(
			href,
		);
	});

	it("draws a starfield behind the content that screen readers skip", () => {
		const hero = renderHero();

		const starfield = within(hero).getByTestId("starfield");

		expect(starfield.getAttribute("aria-hidden")).toBe("true");
		expect(starfield.children).toHaveLength(130);
	});

	it("places the black hole and its glow behind the content, hidden from screen readers", () => {
		const hero = renderHero();

		const blackHole = within(hero).getByTestId("hero-black-hole");
		const glow = within(blackHole).getByTestId("hero-glow");
		const content = within(hero).getByRole("heading", { level: 1 });

		expect(
			within(blackHole).getByTestId("black-hole").getAttribute("aria-hidden"),
		).toBe("true");
		expect(glow.getAttribute("aria-hidden")).toBe("true");
		expect(
			blackHole.compareDocumentPosition(content) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	it("lets the asteroids drift in front of the black hole and behind the content", () => {
		const hero = renderHero();

		const blackHole = within(hero).getByTestId("hero-black-hole");
		const asteroidField = within(hero).getByTestId("asteroid-field");
		const content = within(hero).getByRole("heading", { level: 1 });

		expect(
			blackHole.compareDocumentPosition(asteroidField) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
		expect(
			asteroidField.compareDocumentPosition(content) &
				Node.DOCUMENT_POSITION_FOLLOWING,
		).toBeTruthy();
	});

	describe("asteroid counters", () => {
		beforeEach(() => {
			fakeReducedMotionPreference(false);
			fakeFieldSize(1440, 860);
		});

		it("starts both counters at 000 with the hint", () => {
			renderHero();

			expect(asteroidStatus().textContent).toContain("Rocks broken 000");
			expect(asteroidStatus().textContent).toContain("Lost to the void 000");
			expect(asteroidStatus().textContent).toContain(
				"Click a rock to break it",
			);
		});

		it("counts every rock broken", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			renderHero();

			fireEvent.pointerDown(asteroidCanvas(), { clientX: 144, clientY: 86 });
			fireEvent.pointerDown(asteroidCanvas(), { clientX: 144, clientY: 86 });

			expect(asteroidStatus().textContent).toContain("Rocks broken 002");
		});

		it("counts every rock lost to the void", () => {
			vi.spyOn(Math, "random").mockReturnValue(0);
			const { runFrames } = fakeAnimationFrames();
			renderHero();

			act(() => runFrames(1));

			expect(asteroidStatus().textContent).toContain("Lost to the void 009");
		});
	});

	describe("pause button", () => {
		beforeEach(() => {
			fakeFieldSize(1440, 860);
		});

		function pauseButton() {
			return screen.getByRole("button", { name: /asteroids/ });
		}

		it("starts running for visitors who do not prefer reduced motion", () => {
			fakeReducedMotionPreference(false);
			const { pendingFrameCount } = fakeAnimationFrames();
			renderHero();

			expect(pauseButton().textContent).toBe("Pause asteroids");
			expect(pauseButton().getAttribute("aria-pressed")).toBe("false");
			expect(pendingFrameCount()).toBe(2);
		});

		it("pauses both the asteroids and the black hole, and resumes them", () => {
			fakeReducedMotionPreference(false);
			const { pendingFrameCount } = fakeAnimationFrames();
			renderHero();

			fireEvent.click(pauseButton());

			expect(pauseButton().textContent).toBe("Resume asteroids");
			expect(pauseButton().getAttribute("aria-pressed")).toBe("true");
			expect(pendingFrameCount()).toBe(0);

			fireEvent.click(pauseButton());

			expect(pauseButton().textContent).toBe("Pause asteroids");
			expect(pendingFrameCount()).toBe(2);
		});

		it("drops the hint and ignores clicks on rocks while paused", () => {
			fakeReducedMotionPreference(false);
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			renderHero();

			fireEvent.click(pauseButton());
			fireEvent.pointerDown(asteroidCanvas(), { clientX: 144, clientY: 86 });

			expect(asteroidStatus().textContent).toContain("Rocks broken 000");
			expect(screen.queryByText("Resume")).toBeNull();
			expect(asteroidStatus().textContent).not.toContain(
				"Click a rock to break it",
			);
			expect(
				screen.getByRole("button", { name: "Resume asteroids" }),
			).toBeDefined();
		});

		it("starts paused for visitors who prefer reduced motion", () => {
			fakeReducedMotionPreference(true);
			const { pendingFrameCount } = fakeAnimationFrames();
			renderHero();

			expect(pauseButton().textContent).toBe("Resume asteroids");
			expect(pendingFrameCount()).toBe(0);

			fireEvent.click(pauseButton());

			expect(pendingFrameCount()).toBe(2);
		});
	});
});
