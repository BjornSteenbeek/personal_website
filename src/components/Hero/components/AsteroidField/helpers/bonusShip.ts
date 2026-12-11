import type {
	Motion,
	Point,
	Random,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type { FieldSize } from "@/components/Hero/components/AsteroidField/helpers/placeAsteroid";

export type BonusShip = Motion;

export const bonusShipHalfWidth = 21;

const slowestSpeed = 420;
const speedSpread = 120;
const steepestClimb = 0.18;
const highestShare = 0.12;
const flightLaneShare = 0.76;
const hitRadius = 20;

function startOutside(field: FieldSize, isFlyingRight: boolean) {
	return isFlyingRight
		? -bonusShipHalfWidth * 2
		: field.width + bonusShipHalfWidth * 2;
}

export function launchBonusShip(field: FieldSize, random: Random): BonusShip {
	const isFlyingRight = random() < 0.5;
	const direction = isFlyingRight ? 1 : -1;
	const speed = slowestSpeed + random() * speedSpread;
	const climb = (random() * 2 - 1) * steepestClimb;
	return {
		x: startOutside(field, isFlyingRight),
		y: field.height * (highestShare + random() * flightLaneShare),
		velocityX: direction * speed,
		velocityY: climb * speed,
	};
}

export function flyBonusShip(ship: BonusShip, seconds: number): BonusShip {
	return {
		...ship,
		x: ship.x + ship.velocityX * seconds,
		y: ship.y + ship.velocityY * seconds,
	};
}

export function hasLeftField(ship: BonusShip, field: FieldSize) {
	const margin = bonusShipHalfWidth * 3;
	const isPastLeftEdge = ship.velocityX < 0 && ship.x < -margin;
	const isPastRightEdge = ship.velocityX > 0 && ship.x > field.width + margin;
	const isPastTopOrBottom = ship.y < -margin || ship.y > field.height + margin;
	return isPastLeftEdge || isPastRightEdge || isPastTopOrBottom;
}

export function isBonusShipAt(ship: BonusShip, point: Point, padding: number) {
	return Math.hypot(ship.x - point.x, ship.y - point.y) < hitRadius + padding;
}
