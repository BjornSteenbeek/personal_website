import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { BlackHole } from "@/components/Hero/components/BlackHole/BlackHole";
import {
	fakeAnimationFrames,
	fakeCanvasContext,
	fakeIntersectionObserver,
	fakeReducedMotionPreference,
	switchPageVisibility,
} from "@/components/Hero/components/BlackHole/helpers/fakeBrowser";

function renderAnimatedBlackHole() {
	const { paintedFrames } = fakeCanvasContext();
	const animationFrames = fakeAnimationFrames();
	render(
		<ChakraProvider>
			<BlackHole />
		</ChakraProvider>,
	);
	return { paintedFrames, ...animationFrames };
}

beforeEach(() => {
	fakeReducedMotionPreference(false);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("BlackHole visibility", () => {
	it("stops animating while scrolled out of view and resumes when back", () => {
		const scrollBlackHole = fakeIntersectionObserver();
		const { paintedFrames, runFrames, pendingFrameCount } =
			renderAnimatedBlackHole();

		act(() => scrollBlackHole(false));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(1);
		expect(pendingFrameCount()).toBe(0);

		act(() => scrollBlackHole(true));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(6);
	});

	it("stops animating while the tab is hidden and resumes when shown", () => {
		const { paintedFrames, runFrames, pendingFrameCount } =
			renderAnimatedBlackHole();

		act(() => switchPageVisibility("hidden"));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(1);
		expect(pendingFrameCount()).toBe(0);

		act(() => switchPageVisibility("visible"));
		act(() => runFrames(5));

		expect(paintedFrames).toHaveLength(6);
	});
});
