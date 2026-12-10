import { flareRamp, solarRamp } from "@/theme/palette";

const holePaletteHex = [
	"#000000",
	"#2A0804",
	"#4A0D05",
	flareRamp[700],
	flareRamp[600],
	flareRamp[400],
	solarRamp[400],
	solarRamp[200],
	solarRamp[100],
];

const bayerThresholds = [
	0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5,
].map((step) => step / 16);

function toImageDataPixel(hex: string) {
	const rgb = Number.parseInt(hex.slice(1), 16);
	const red = (rgb >> 16) & 255;
	const green = (rgb >> 8) & 255;
	const blue = rgb & 255;
	return ((255 << 24) | (blue << 16) | (green << 8) | red) >>> 0;
}

const holePalette = holePaletteHex.map(toImageDataPixel);
const brightestShade = holePalette.length - 1;

export const transparentPixel = 0;
export const shadowPixel = holePalette[0];

export function ditheredShade(intensity: number, column: number, row: number) {
	const threshold = bayerThresholds[(row % 4) * 4 + (column % 4)];
	const shade = Math.floor(intensity * brightestShade + threshold);
	return Math.min(brightestShade, Math.max(0, shade));
}

export function ditheredPixel(intensity: number, column: number, row: number) {
	const shade = ditheredShade(intensity, column, row);
	if (shade === 0) {
		return transparentPixel;
	}
	return holePalette[shade];
}
