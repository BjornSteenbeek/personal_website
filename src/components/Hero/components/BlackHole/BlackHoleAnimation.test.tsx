import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { BlackHole } from "@/components/Hero/components/BlackHole/BlackHole";
import {
	fakeAnimationFrames,
	fakeCanvasContext,
	fakeReducedMotionPreference,
} from "@/components/Hero/components/BlackHole/helpers/fakeBrowser";

function renderBlackHole(isPaused: boolean) {
	return render(
		<ChakraProvider>
			<BlackHole isPaused={isPaused} />
		</ChakraProvider>,
	);
}

function rerenderBlackHole(
	view: ReturnType<typeof renderBlackHole>,
	isPaused: boolean,
) {
	view.rerender(
		<ChakraProvider>
			<BlackHole isPaused={isPaused} />
		</ChakraProvider>,
	);
}

beforeEach(() => {
	fakeReducedMotionPreference(false);
});

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("BlackHole animation", () => {
	it("turns the accretion disk every frame", () => {
		const { paintedFrames } = fakeCanvasContext();
		const { runFrames } = fakeAnimationFrames();
		renderBlackHole(false);

		act(() => runFrames(10));

		expect(paintedFrames).toHaveLength(11);
		expect(paintedFrames.at(-1)).not.toEqual(paintedFrames[0]);
	});

	it("freezes on the current frame while paused", () => {
		const { paintedFrames } = fakeCanvasContext();
		const { runFrames, pendingFrameCount } = fakeAnimationFrames();
		const view = renderBlackHole(false);
		act(() => runFrames(10));

		rerenderBlackHole(view, true);
		act(() => runFrames(10));

		expect(paintedFrames).toHaveLength(11);
		expect(pendingFrameCount()).toBe(0);
	});

	it("continues from the frozen frame when resumed", () => {
		const { paintedFrames } = fakeCanvasContext();
		const { runFrames } = fakeAnimationFrames();
		const view = renderBlackHole(false);
		act(() => runFrames(10));
		rerenderBlackHole(view, true);
		const frozenFrame = paintedFrames.at(-1);

		rerenderBlackHole(view, false);
		act(() => runFrames(1));

		expect(paintedFrames.at(-1)).toEqual(frozenFrame);
		act(() => runFrames(1));
		expect(paintedFrames.at(-1)).not.toEqual(frozenFrame);
		expect(paintedFrames.at(-1)).not.toEqual(paintedFrames[0]);
	});

	it("shows one still frame when the visitor prefers reduced motion", () => {
		fakeReducedMotionPreference(true);
		const { paintedFrames } = fakeCanvasContext();
		const { runFrames, pendingFrameCount } = fakeAnimationFrames();
		renderBlackHole(false);

		act(() => runFrames(10));

		expect(paintedFrames).toHaveLength(1);
		expect(pendingFrameCount()).toBe(0);
	});
});
