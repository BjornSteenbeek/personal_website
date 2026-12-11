import type { Asteroid } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	type PixelCanvas,
	paintAsteroid,
} from "@/components/Hero/components/AsteroidField/helpers/paintAsteroid";
import { paintBonusShip } from "@/components/Hero/components/AsteroidField/helpers/paintBonusShip";
import { paintDebris } from "@/components/Hero/components/AsteroidField/helpers/paintDebris";
import { lightRock } from "@/components/Hero/components/AsteroidField/helpers/rockLight";
import {
	bakeRockTexture,
	type RockTexture,
} from "@/components/Hero/components/AsteroidField/helpers/rockTexture";

export type AsteroidScene = {
	field: AsteroidField;
	hoveredAsteroidId: number | null;
};

export type PaintAsteroidScene = (scene: AsteroidScene) => void;

export function paintNothing() {}

function textureCache(pixelSize: number) {
	const textures = new Map<number, RockTexture>();
	return {
		textureOf(asteroid: Asteroid) {
			const cached = textures.get(asteroid.id);
			if (cached) {
				return cached;
			}
			const texture = bakeRockTexture(asteroid, pixelSize);
			textures.set(asteroid.id, texture);
			return texture;
		},
		forgetAllBut(asteroids: Asteroid[]) {
			const ids = new Set(asteroids.map((asteroid) => asteroid.id));
			for (const id of textures.keys()) {
				if (!ids.has(id)) {
					textures.delete(id);
				}
			}
		},
	};
}

export function createAsteroidPainter(
	canvas: HTMLCanvasElement,
	field: { width: number; height: number },
	pixelSize: number,
): PaintAsteroidScene {
	const columns = Math.ceil(field.width / pixelSize);
	const rows = Math.ceil(field.height / pixelSize);
	canvas.width = columns;
	canvas.height = rows;
	canvas.style.width = `${columns * pixelSize}px`;
	canvas.style.height = `${rows * pixelSize}px`;

	const context = canvas.getContext("2d");
	if (!context || columns === 0 || rows === 0) {
		return paintNothing;
	}
	const image = context.createImageData(columns, rows);
	const pixelCanvas: PixelCanvas = {
		pixels: new Uint32Array(image.data.buffer),
		columns,
		rows,
		pixelSize,
	};
	const textures = textureCache(pixelSize);

	return ({ field: asteroidField, hoveredAsteroidId }) => {
		pixelCanvas.pixels.fill(0);
		textures.forgetAllBut(asteroidField.asteroids);
		for (const asteroid of asteroidField.asteroids) {
			paintAsteroid(pixelCanvas, {
				asteroid,
				texture: textures.textureOf(asteroid),
				light: lightRock(
					asteroid,
					asteroidField.holeCenter,
					asteroidField.width,
				),
				isHovered: asteroid.id === hoveredAsteroidId,
			});
		}
		if (asteroidField.bonusShip) {
			paintBonusShip(pixelCanvas, asteroidField.bonusShip);
		}
		for (const piece of asteroidField.debris) {
			paintDebris(pixelCanvas, piece);
		}
		context.putImageData(image, 0, 0);
	};
}
