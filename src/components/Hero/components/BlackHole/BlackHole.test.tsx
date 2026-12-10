import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import {
	BlackHole,
	type BlackHoleProps,
} from "@/components/Hero/components/BlackHole/BlackHole";
import { fakeCanvasContext } from "@/components/Hero/components/BlackHole/helpers/fakeBrowser";

function renderBlackHole(props: BlackHoleProps = {}) {
	render(
		<ChakraProvider>
			<BlackHole {...props} />
		</ChakraProvider>,
	);
	const blackHole = screen.getByTestId("black-hole");
	const canvas = blackHole.querySelector("canvas");
	if (!canvas) {
		throw new Error("The black hole has no canvas");
	}
	return { blackHole, canvas };
}

afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("BlackHole", () => {
	it("draws the black hole on the canvas", () => {
		const { context } = fakeCanvasContext();

		renderBlackHole();

		expect(context.putImageData).toHaveBeenCalled();
	});

	it("uses the Hero design's size by default", () => {
		fakeCanvasContext();

		const { canvas } = renderBlackHole();

		expect([canvas.width, canvas.height]).toEqual([191, 191]);
		expect(canvas.style.width).toBe("573px");
		expect(canvas.style.height).toBe("573px");
	});

	it("draws one canvas pixel per pixel size", () => {
		fakeCanvasContext();

		const { canvas } = renderBlackHole({
			width: 200,
			height: 120,
			pixelSize: 4,
		});

		expect([canvas.width, canvas.height]).toEqual([50, 30]);
		expect(canvas.style.width).toBe("200px");
	});

	it("is hidden from screen readers", () => {
		fakeCanvasContext();

		const { blackHole } = renderBlackHole();

		expect(blackHole.getAttribute("aria-hidden")).toBe("true");
	});

	it("renders without a canvas context", () => {
		vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);

		expect(() => renderBlackHole()).not.toThrow();
	});
});
