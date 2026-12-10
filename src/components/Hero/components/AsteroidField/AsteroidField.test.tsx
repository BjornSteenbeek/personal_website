import { act, cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { AsteroidField } from "@/components/Hero/components/AsteroidField/AsteroidField";
import {
	fakeAnimationFrames,
	fakeCanvasContext,
	fakeFieldSize,
	fakeIntersectionObserver,
	fakeReducedMotionPreference,
	switchPageVisibility,
} from "@/components/Hero/helpers/fakeBrowser";

function renderAsteroidField() {
	const { paintedFrames } = fakeCanvasContext();
	const animationFrames = fakeAnimationFrames();
	render(
		<ChakraProvider>
			<AsteroidField holeAnchorRef={createRef()} />
		</ChakraProvider>,
	);
	return { paintedFrames, ...animationFrames };
}

beforeEach(() => {
	fakeReducedMotionPreference(false);
	fakeFieldSize(1440, 860);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("AsteroidField", () => {
	it("is hidden from screen readers", () => {
		renderAsteroidField();

		expect(
			screen.getByTestId("asteroid-field").getAttribute("aria-hidden"),
		).toBe("true");
	});

	it("draws the rocks right away and moves them every frame", () => {
		const { paintedFrames, runFrames } = renderAsteroidField();

		expect(paintedFrames).toHaveLength(1);

		act(() => runFrames(3));

		expect(paintedFrames).toHaveLength(4);
		expect(paintedFrames[3]).not.toEqual(paintedFrames[0]);
	});

	it("stops animating while scrolled out of view and continues when back", () => {
		const scrollField = fakeIntersectionObserver();
		const { paintedFrames, runFrames, pendingFrameCount } =
			renderAsteroidField();

		act(() => scrollField(false));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(1);
		expect(pendingFrameCount()).toBe(0);

		act(() => scrollField(true));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(6);
	});

	it("stops animating while the tab is hidden and continues when shown", () => {
		const { paintedFrames, runFrames, pendingFrameCount } =
			renderAsteroidField();

		act(() => switchPageVisibility("hidden"));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(1);
		expect(pendingFrameCount()).toBe(0);

		act(() => switchPageVisibility("visible"));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(6);
	});
});
