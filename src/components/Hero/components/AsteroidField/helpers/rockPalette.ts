import { toImageDataPixel } from "@/components/Hero/helpers/pixelArt";
import { flareRamp, solarRamp } from "@/theme/palette";

export const coolRockShades = [
	"#111115",
	"#1C1B21",
	"#2B2930",
	"#3E3B45",
	"#5A5662",
	"#86818D",
].map(toImageDataPixel);

export const warmRockShades = [
	"#1E0C0A",
	"#3D130C",
	"#6E1F0F",
	"#A93616",
	"#E4642A",
	"#F2B04A",
].map(toImageDataPixel);

export const brightestRockShade = coolRockShades.length - 1;

export const hoveredRockOutline = toImageDataPixel(solarRamp[400]);

export const debrisShades = [
	flareRamp[700],
	flareRamp[400],
	solarRamp[400],
	solarRamp[100],
].map(toImageDataPixel);
