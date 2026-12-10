import type { Debris } from "@/components/Hero/components/AsteroidField/helpers/debris";
import type { PixelCanvas } from "@/components/Hero/components/AsteroidField/helpers/paintAsteroid";
import { debrisShades } from "@/components/Hero/components/AsteroidField/helpers/rockPalette";

const brightestDebrisShade = debrisShades.length - 1;

export function paintDebris(canvas: PixelCanvas, piece: Debris) {
	const column = Math.floor(piece.x / canvas.pixelSize);
	const row = Math.floor(piece.y / canvas.pixelSize);
	const isOnCanvas =
		column >= 0 && row >= 0 && column < canvas.columns && row < canvas.rows;
	if (!isOnCanvas) {
		return;
	}
	const shade = Math.min(
		brightestDebrisShade,
		Math.max(0, Math.floor(piece.life * debrisShades.length)),
	);
	canvas.pixels[row * canvas.columns + column] = debrisShades[shade];
}
