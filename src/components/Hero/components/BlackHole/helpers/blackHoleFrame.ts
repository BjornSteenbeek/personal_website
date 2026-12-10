export type BlackHoleFrame = {
	width: number;
	height: number;
	pixelSize: number;
	columns: number;
	rows: number;
};

export function planBlackHoleFrame(
	width: number,
	height: number,
	pixelSize: number,
): BlackHoleFrame {
	return {
		width,
		height,
		pixelSize,
		columns: Math.ceil(width / pixelSize),
		rows: Math.ceil(height / pixelSize),
	};
}
