import type {
	Asteroid,
	Motion,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type Debris = Motion & { life: number };

const piecesPerBurst = 16;
const dragPerFrame = 0.97;
const fadePerSecond = 1.4;

function flyingPiece(asteroid: Asteroid, random: Random): Debris {
	const angle = random() * Math.PI * 2;
	const speed = 60 + random() * 170;
	return {
		x: asteroid.x,
		y: asteroid.y,
		velocityX: Math.cos(angle) * speed + asteroid.velocityX,
		velocityY: Math.sin(angle) * speed + asteroid.velocityY,
		life: 0.7 + random() * 0.3,
	};
}

export function burstIntoDebris(asteroid: Asteroid, random: Random) {
	return Array.from({ length: piecesPerBurst }, () =>
		flyingPiece(asteroid, random),
	);
}

export function driftDebris(debris: Debris[], seconds: number) {
	return debris
		.map((piece) => ({
			x: piece.x + piece.velocityX * seconds,
			y: piece.y + piece.velocityY * seconds,
			velocityX: piece.velocityX * dragPerFrame,
			velocityY: piece.velocityY * dragPerFrame,
			life: piece.life - seconds * fadePerSecond,
		}))
		.filter((piece) => piece.life > 0);
}
