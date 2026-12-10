import type { RockToPaint } from "@/components/Hero/components/AsteroidField/helpers/paintAsteroid";
import { shineOnSurface } from "@/components/Hero/components/AsteroidField/helpers/rockLight";
import {
	brightestRockShade,
	coolRockShades,
	hoveredRockOutline,
	warmRockShades,
} from "@/components/Hero/components/AsteroidField/helpers/rockPalette";
import type { RockTexture } from "@/components/Hero/components/AsteroidField/helpers/rockTexture";
import { ditheredShade } from "@/components/Hero/helpers/pixelArt";

export type Turn = { cosine: number; sine: number };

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

export function rockColor(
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
