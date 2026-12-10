import type { Asteroid } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import { rockColor } from "@/components/Hero/components/AsteroidField/helpers/rockColor";
import type { RockLight } from "@/components/Hero/components/AsteroidField/helpers/rockLight";
import type { RockTexture } from "@/components/Hero/components/AsteroidField/helpers/rockTexture";

export type PixelCanvas = {
	pixels: Uint32Array;
	columns: number;
	rows: number;
	pixelSize: number;
};

export type RockToPaint = {
	asteroid: Asteroid;
	texture: RockTexture;
	light: RockLight;
	isHovered: boolean;
};

export function paintAsteroid(canvas: PixelCanvas, rock: RockToPaint) {
	const { asteroid, texture } = rock;
	const scale = Math.max(0.1, asteroid.scale);
	const angle = (asteroid.rotationInDegrees * Math.PI) / 180;
	const turn = { cosine: Math.cos(angle), sine: Math.sin(angle) };
	const centerColumn = asteroid.x / canvas.pixelSize;
	const centerRow = asteroid.y / canvas.pixelSize;
	const reach = (texture.size / 2) * scale * 1.42 + 1;
	const firstColumn = Math.max(0, Math.floor(centerColumn - reach));
	const lastColumn = Math.min(
		canvas.columns - 1,
		Math.ceil(centerColumn + reach),
	);
	const firstRow = Math.max(0, Math.floor(centerRow - reach));
	const lastRow = Math.min(canvas.rows - 1, Math.ceil(centerRow + reach));
	for (let row = firstRow; row <= lastRow; row++) {
		for (let column = firstColumn; column <= lastColumn; column++) {
			const offsetX = column + 0.5 - centerColumn;
			const offsetY = row + 0.5 - centerRow;
			const textureColumn = Math.floor(
				(offsetX * turn.cosine + offsetY * turn.sine) / scale + texture.center,
			);
			const textureRow = Math.floor(
				(-offsetX * turn.sine + offsetY * turn.cosine) / scale + texture.center,
			);
			const isOutsideTexture =
				textureColumn < 0 ||
				textureRow < 0 ||
				textureColumn >= texture.size ||
				textureRow >= texture.size;
			if (isOutsideTexture) {
				continue;
			}
			const index = textureRow * texture.size + textureColumn;
			if (!texture.isRock[index]) {
				continue;
			}
			canvas.pixels[row * canvas.columns + column] = rockColor(
				rock,
				index,
				turn,
				column,
				row,
			);
		}
	}
}
