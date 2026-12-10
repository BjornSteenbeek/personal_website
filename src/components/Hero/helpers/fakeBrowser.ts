import { vi } from "vitest";

const frameDurationInMilliseconds = 16;

export function fakeCanvasContext() {
	const paintedFrames: Uint32Array[] = [];
	const context = {
		createImageData: (columns: number, rows: number) => ({
			data: new Uint8ClampedArray(columns * rows * 4),
		}),
		putImageData: vi.fn((image: { data: Uint8ClampedArray }) => {
			paintedFrames.push(new Uint32Array(image.data.buffer).slice());
		}),
	};
	vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
		context as unknown as CanvasRenderingContext2D,
	);
	return { context, paintedFrames };
}

export function fakeAnimationFrames() {
	const pendingFrames = new Map<number, FrameRequestCallback>();
	const clock = { now: 0, lastRequestId: 0 };
	vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
		clock.lastRequestId += 1;
		pendingFrames.set(clock.lastRequestId, callback);
		return clock.lastRequestId;
	});
	vi.stubGlobal("cancelAnimationFrame", (requestId: number) => {
		pendingFrames.delete(requestId);
	});

	function runFrames(
		frameCount: number,
		millisecondsPerFrame = frameDurationInMilliseconds,
	) {
		for (let frame = 0; frame < frameCount; frame++) {
			clock.now += millisecondsPerFrame;
			const callbacks = [...pendingFrames.values()];
			pendingFrames.clear();
			for (const callback of callbacks) {
				callback(clock.now);
			}
		}
	}

	return { runFrames, pendingFrameCount: () => pendingFrames.size };
}

export function fakeReducedMotionPreference(prefersReducedMotion: boolean) {
	vi.stubGlobal("matchMedia", (query: string) => ({
		matches: prefersReducedMotion,
		media: query,
		addEventListener: () => {},
		removeEventListener: () => {},
	}));
}

export function fakeIntersectionObserver() {
	const observers: IntersectionObserverCallback[] = [];
	class FakeIntersectionObserver {
		constructor(callback: IntersectionObserverCallback) {
			observers.push(callback);
		}
		observe() {}
		disconnect() {}
	}
	vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);

	return function scrollBlackHole(isIntersecting: boolean) {
		for (const reportChanges of observers) {
			reportChanges(
				[{ isIntersecting } as IntersectionObserverEntry],
				{} as IntersectionObserver,
			);
		}
	};
}

export function fakeFieldSize(width: number, height: number) {
	vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(width);
	vi.spyOn(HTMLElement.prototype, "clientHeight", "get").mockReturnValue(
		height,
	);
}

export function switchPageVisibility(visibilityState: DocumentVisibilityState) {
	vi.spyOn(document, "visibilityState", "get").mockReturnValue(visibilityState);
	document.dispatchEvent(new Event("visibilitychange"));
}
