import type { Asteroid } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	type RockLight,
	shineOnSurface,
} from "@/components/Hero/components/AsteroidField/helpers/rockLight";
import {
	brightestRockShade,
	coolRockShades,
	hoveredRockOutline,
	warmRockShades,
} from "@/components/Hero/components/AsteroidField/helpers/rockPalette";
import type { RockTexture } from "@/components/Hero/components/AsteroidField/helpers/rockTexture";
import { ditheredShade } from "@/components/Hero/helpers/pixelArt";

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

type Turn = { cosine: number; sine: number };

const rockContrast = 1.04;

function turnedNormal(texture: RockTexture, index: number, turn: Turn) {
	const normalX = texture.normalX[index];
	const normalY = texture.normalY[index];
	return {
		x: normalX * turn.cosine - normalY * turn.sine,
		y: normalX * turn.sine + normalY * turn.cosine,
		z: texture.normalZ[index],
	};
}

function rockColor(
	rock: RockToPaint,
	index: number,
	turn: Turn,
	column: number,
	row: number,
) {
	if (rock.isHovered && rock.texture.isEdge[index]) {
		return hoveredRockOutline;
	}
	const normal = turnedNormal(rock.texture, index, turn);
	const shine = shineOnSurface(rock.light, normal, rock.texture.albedo[index]);
	const shade = ditheredShade(
		shine.intensity * rockContrast,
		brightestRockShade,
		column,
		row,
	);
	const shades = shine.isLitByDisk ? warmRockShades : coolRockShades;
	return shades[shade];
}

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
