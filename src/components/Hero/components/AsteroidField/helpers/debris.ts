import type {
	Motion,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type Debris = Motion & { life: number };

const piecesPerBurst = 16;
const dragPerFrame = 0.97;
const fadePerSecond = 1.4;

function flyingPiece(burstingObject: Motion, random: Random): Debris {
	const angle = random() * Math.PI * 2;
	const speed = 60 + random() * 170;
	return {
		x: burstingObject.x,
		y: burstingObject.y,
		velocityX: Math.cos(angle) * speed + burstingObject.velocityX,
		velocityY: Math.sin(angle) * speed + burstingObject.velocityY,
		life: 0.7 + random() * 0.3,
	};
}

export function burstIntoDebris(
	burstingObject: Motion,
	random: Random,
	pieceCount = piecesPerBurst,
) {
	return Array.from({ length: pieceCount }, () =>
		flyingPiece(burstingObject, random),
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
