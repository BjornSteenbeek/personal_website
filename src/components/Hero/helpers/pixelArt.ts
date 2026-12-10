const bayerThresholds = [
	0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5,
].map((step) => step / 16);

export function toImageDataPixel(hex: string) {
	const rgb = Number.parseInt(hex.slice(1), 16);
	const red = (rgb >> 16) & 255;
	const green = (rgb >> 8) & 255;
	const blue = rgb & 255;
	return ((255 << 24) | (blue << 16) | (green << 8) | red) >>> 0;
}

export function bayerThreshold(column: number, row: number) {
	return bayerThresholds[(row % 4) * 4 + (column % 4)];
}

export function ditheredShade(
	intensity: number,
	brightestShade: number,
	column: number,
	row: number,
) {
	const shade = Math.floor(
		intensity * brightestShade + bayerThreshold(column, row),
	);
	return Math.min(brightestShade, Math.max(0, shade));
}
