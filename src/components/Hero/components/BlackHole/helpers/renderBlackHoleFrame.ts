import type { BlackHoleFrame } from "@/components/Hero/components/BlackHole/helpers/blackHoleFrame";
import { blackHolePixel } from "@/components/Hero/components/BlackHole/helpers/blackHolePixel";
import { measureBlackHole } from "@/components/Hero/components/BlackHole/helpers/blackHoleShape";

export function renderBlackHoleFrame(
	pixels: Uint32Array,
	frame: BlackHoleFrame,
	time: number,
) {
	const shape = measureBlackHole(frame.width, frame.height);
	for (let row = 0; row < frame.rows; row++) {
		for (let column = 0; column < frame.columns; column++) {
			pixels[row * frame.columns + column] = blackHolePixel(
				shape,
				frame,
				column,
				row,
				time,
			);
		}
	}
}
