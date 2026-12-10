import {
	ditheredShade as ditheredRampShade,
	toImageDataPixel,
} from "@/components/Hero/helpers/pixelArt";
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

const holePalette = holePaletteHex.map(toImageDataPixel);
const brightestShade = holePalette.length - 1;

export const transparentPixel = 0;
export const shadowPixel = holePalette[0];

export function ditheredShade(intensity: number, column: number, row: number) {
	return ditheredRampShade(intensity, brightestShade, column, row);
}

export function ditheredPixel(intensity: number, column: number, row: number) {
	const shade = ditheredShade(intensity, column, row);
	if (shade === 0) {
		return transparentPixel;
	}
	return holePalette[shade];
}
