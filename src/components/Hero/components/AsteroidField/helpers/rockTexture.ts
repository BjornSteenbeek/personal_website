import type { Asteroid } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	outlineRadius,
	shadeSurface,
	surfaceAlbedo,
} from "@/components/Hero/components/AsteroidField/helpers/rockSurface";

export type RockTexture = {
	size: number;
	center: number;
	isRock: Uint8Array;
	isEdge: Uint8Array;
	normalX: Float32Array;
	normalY: Float32Array;
	normalZ: Float32Array;
	albedo: Float32Array;
};

function markEdges(texture: RockTexture) {
	const { size, isRock, isEdge } = texture;
	for (let row = 0; row < size; row++) {
		for (let column = 0; column < size; column++) {
			const index = row * size + column;
			const touchesBorder =
				column === 0 || row === 0 || column === size - 1 || row === size - 1;
			const touchesSpace =
				!isRock[index - 1] ||
				!isRock[index + 1] ||
				!isRock[index - size] ||
				!isRock[index + size];
			isEdge[index] = isRock[index] && (touchesBorder || touchesSpace) ? 1 : 0;
		}
	}
}

function emptyTexture(size: number): RockTexture {
	const pixelCount = size * size;
	return {
		size,
		center: size / 2,
		isRock: new Uint8Array(pixelCount),
		isEdge: new Uint8Array(pixelCount),
		normalX: new Float32Array(pixelCount),
		normalY: new Float32Array(pixelCount),
		normalZ: new Float32Array(pixelCount),
		albedo: new Float32Array(pixelCount),
	};
}

export function bakeRockTexture(
	asteroid: Asteroid,
	pixelSize: number,
): RockTexture {
	const radius = asteroid.radius / pixelSize;
	const texture = emptyTexture(Math.ceil(radius * 2) + 3);
	for (let row = 0; row < texture.size; row++) {
		for (let column = 0; column < texture.size; column++) {
			const x = column + 0.5 - texture.center;
			const y = row + 0.5 - texture.center;
			const edge = outlineRadius(asteroid, radius, Math.atan2(y, x));
			if (Math.hypot(x, y) > edge) {
				continue;
			}
			const index = row * texture.size + column;
			const surface = shadeSurface(asteroid, radius, {
				x,
				y,
				outlineRadius: edge,
			});
			const flatness = Math.min(surface.x ** 2 + surface.y ** 2, 0.96);
			const z = Math.sqrt(Math.max(0.04, 1 - flatness));
			const length = Math.hypot(surface.x, surface.y, z);
			texture.isRock[index] = 1;
			texture.normalX[index] = surface.x / length;
			texture.normalY[index] = surface.y / length;
			texture.normalZ[index] = z / length;
			texture.albedo[index] =
				surfaceAlbedo(asteroid, column, row) + surface.albedo;
		}
	}
	markEdges(texture);
	return texture;
}
