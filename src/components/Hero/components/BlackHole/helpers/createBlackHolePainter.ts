import type { BlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/blackHoleFrame";
import { renderBlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/renderBlackHoleFrame";

export type PaintBlackHole = (time: number) => void;

export function paintNothing() {}

export function createBlackHolePainter(
	canvas: HTMLCanvasElement,
	frame: BlackHoleFrame,
): PaintBlackHole {
	canvas.width = frame.columns;
	canvas.height = frame.rows;
	canvas.style.width = `${frame.columns * frame.pixelSize}px`;
	canvas.style.height = `${frame.rows * frame.pixelSize}px`;

	const context = canvas.getContext("2d");
	if (!context) {
		return paintNothing;
	}
	const image = context.createImageData(frame.columns, frame.rows);
	const pixels = new Uint32Array(image.data.buffer);

	return (time) => {
		renderBlackHoleFrame(pixels, frame, time);
		context.putImageData(image, 0, 0);
	};
}
