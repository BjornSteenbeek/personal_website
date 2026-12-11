import type { Random } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { AsteroidField } from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { burstIntoDebris } from "@/components/Hero/components/AsteroidField/helpers/debris";

const explosionPieceCount = 40;
const momentumKeptByDebris = 0.25;

export function explodeBonusShip(
	field: AsteroidField,
	random: Random = Math.random,
): AsteroidField {
	const ship = field.bonusShip;
	if (!ship) {
		return field;
	}
	const explosionCenter = {
		...ship,
		velocityX: ship.velocityX * momentumKeptByDebris,
		velocityY: ship.velocityY * momentumKeptByDebris,
	};
	return {
		...field,
		bonusShip: null,
		debris: [
			...field.debris,
			...burstIntoDebris(explosionCenter, random, explosionPieceCount),
		],
	};
}
