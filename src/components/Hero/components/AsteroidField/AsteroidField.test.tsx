import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
} from "@testing-library/react";
import { createRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { AsteroidField } from "@/components/Hero/components/AsteroidField/AsteroidField";
import { idlePace } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	fakeAnimationFrames,
	fakeCanvasContext,
	fakeFieldSize,
	fakeIntersectionObserver,
	switchPageVisibility,
} from "@/components/Hero/helpers/fakeBrowser";

const rockPosition = { clientX: 144, clientY: 86 };

function fieldCanvas() {
	const canvas = screen.getByTestId("asteroid-field").querySelector("canvas");
	if (!canvas) {
		throw new Error("The asteroid field has no canvas");
	}
	return canvas;
}

function renderAsteroidField(isPaused = false) {
	const { paintedFrames } = fakeCanvasContext();
	const animationFrames = fakeAnimationFrames();
	const onRockBroken = vi.fn();
	const onRocksSwallowed = vi.fn();
	render(
		<ChakraProvider>
			<AsteroidField
				holeAnchorRef={createRef()}
				isPaused={isPaused}
				pace={idlePace}
				onRockBroken={onRockBroken}
				onBonusShipDestroyed={vi.fn()}
				onRocksSwallowed={onRocksSwallowed}
			/>
		</ChakraProvider>,
	);
	return { paintedFrames, onRockBroken, onRocksSwallowed, ...animationFrames };
}

beforeEach(() => {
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

	it("breaks the rock under the pointer into debris", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.1);
		const { paintedFrames } = renderAsteroidField();
		const canvas = fieldCanvas();

		fireEvent.pointerDown(canvas, rockPosition);

		expect(paintedFrames).toHaveLength(2);
		expect(paintedFrames[1]).not.toEqual(paintedFrames[0]);
	});

	it("reports every broken rock with its size", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.1);
		const { onRockBroken } = renderAsteroidField();

		fireEvent.pointerDown(fieldCanvas(), rockPosition);
		fireEvent.pointerDown(fieldCanvas(), rockPosition);

		expect(onRockBroken).toHaveBeenCalledTimes(2);
		expect(onRockBroken).toHaveBeenCalledWith("large");
	});

	it("gives a finger the same reach around a rock as a mouse", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.1);
		const { onRockBroken } = renderAsteroidField();
		const justOutOfReach = { clientX: 144 + 48, clientY: 86 };

		fireEvent.pointerDown(fieldCanvas(), {
			...justOutOfReach,
			pointerType: "touch",
		});
		fireEvent.pointerDown(fieldCanvas(), {
			...justOutOfReach,
			pointerType: "mouse",
		});

		expect(onRockBroken).not.toHaveBeenCalled();
	});

	it("leaves the field alone when the pointer misses every rock", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.1);
		const { paintedFrames, onRockBroken } = renderAsteroidField();

		fireEvent.pointerDown(fieldCanvas(), { clientX: 1300, clientY: 800 });

		expect(paintedFrames).toHaveLength(1);
		expect(onRockBroken).not.toHaveBeenCalled();
	});

	it("reports the rocks the black hole swallows", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.5);
		const { onRocksSwallowed, runFrames } = renderAsteroidField();

		act(() => runFrames(1));

		expect(onRocksSwallowed).toHaveBeenCalledWith(9);
	});

	it("shows a pointer cursor while hovering a rock", () => {
		vi.spyOn(Math, "random").mockReturnValue(0.1);
		renderAsteroidField();
		const canvas = fieldCanvas();

		fireEvent.pointerMove(canvas, rockPosition);

		expect(getComputedStyle(canvas).cursor).toBe("pointer");

		fireEvent.pointerLeave(canvas);

		expect(getComputedStyle(canvas).cursor).toBe("crosshair");
	});

	describe("while paused", () => {
		it("holds the rocks still", () => {
			const { paintedFrames, runFrames, pendingFrameCount } =
				renderAsteroidField(true);

			act(() => runFrames(5));

			expect(paintedFrames).toHaveLength(1);
			expect(pendingFrameCount()).toBe(0);
		});

		it("does not break rocks", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			const { paintedFrames, onRockBroken } = renderAsteroidField(true);

			fireEvent.pointerDown(fieldCanvas(), rockPosition);

			expect(onRockBroken).not.toHaveBeenCalled();
			expect(paintedFrames).toHaveLength(1);
		});

		it("keeps the default cursor and no highlight over a rock", () => {
			vi.spyOn(Math, "random").mockReturnValue(0.1);
			const { paintedFrames } = renderAsteroidField(true);
			const canvas = fieldCanvas();

			fireEvent.pointerMove(canvas, rockPosition);

			expect(getComputedStyle(canvas).cursor).toBe("default");
			expect(paintedFrames).toHaveLength(1);
		});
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
