import type { BonusShip } from "@/components/Hero/components/AsteroidField/helpers/bonusShip";
import type { PixelCanvas } from "@/components/Hero/components/AsteroidField/helpers/paintAsteroid";
import { toImageDataPixel } from "@/components/Hero/helpers/pixelArt";
import { flareRamp, infoBlue, solarRamp, voidRamp } from "@/theme/palette";

const shipFacingRight = [
	"....ddd.......",
	"....dhhhd.....",
	"f.dhhhhhhcc...",
	"ffdhhhhhhhccc.",
	"fwdhhhhhhhhhhh",
	"ffdhhhhhhhhhd.",
	"f.dhhhhhhhd...",
	"....dhhhd.....",
	"....ddd.......",
];

const shipColors: Record<string, number> = {
	h: toImageDataPixel(voidRamp[200]),
	d: toImageDataPixel(voidRamp[500]),
	c: toImageDataPixel(infoBlue),
	w: toImageDataPixel(solarRamp[200]),
	f: toImageDataPixel(flareRamp[400]),
};

const spriteColumns = shipFacingRight[0].length;
const spriteRows = shipFacingRight.length;

function colorAt(spriteColumn: number, spriteRow: number) {
	return shipColors[shipFacingRight[spriteRow][spriteColumn]];
}

function pixelIndexOnCanvas(canvas: PixelCanvas, column: number, row: number) {
	const isOnCanvas =
		column >= 0 && row >= 0 && column < canvas.columns && row < canvas.rows;
	return isOnCanvas ? row * canvas.columns + column : null;
}

export function paintBonusShip(canvas: PixelCanvas, ship: BonusShip) {
	const isFacingLeft = ship.velocityX < 0;
	const leftColumn = Math.round(ship.x / canvas.pixelSize - spriteColumns / 2);
	const topRow = Math.round(ship.y / canvas.pixelSize - spriteRows / 2);
	for (let spriteRow = 0; spriteRow < spriteRows; spriteRow++) {
		for (let spriteColumn = 0; spriteColumn < spriteColumns; spriteColumn++) {
			const sourceColumn = isFacingLeft
				? spriteColumns - 1 - spriteColumn
				: spriteColumn;
			const color = colorAt(sourceColumn, spriteRow);
			const index = pixelIndexOnCanvas(
				canvas,
				leftColumn + spriteColumn,
				topRow + spriteRow,
			);
			if (color !== undefined && index !== null) {
				canvas.pixels[index] = color;
			}
		}
	}
}
