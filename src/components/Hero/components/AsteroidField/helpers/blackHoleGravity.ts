import type {
	Asteroid,
	Point,
} from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export const horizonRadius = 46;

const gravityStrength = 900000;
const strongestPull = 650;
const swirlReach = 260;
const strongestSwirl = 120;
const topSpeed = 300;
const shrinkReach = 170;
const smallestScale = 0.1;
const swallowMargin = 6;

export function distanceToHole(point: Point, holeCenter: Point) {
	return Math.hypot(holeCenter.x - point.x, holeCenter.y - point.y) || 1;
}

function limitSpeed(velocityX: number, velocityY: number) {
	const speed = Math.hypot(velocityX, velocityY);
	if (speed <= topSpeed) {
		return { velocityX, velocityY };
	}
	return {
		velocityX: (velocityX * topSpeed) / speed,
		velocityY: (velocityY * topSpeed) / speed,
	};
}

function pulledVelocity(
	asteroid: Asteroid,
	holeCenter: Point,
	seconds: number,
) {
	const towardsHoleX = holeCenter.x - asteroid.x;
	const towardsHoleY = holeCenter.y - asteroid.y;
	const distance = distanceToHole(asteroid, holeCenter);
	const pull = Math.min(gravityStrength / distance ** 2, strongestPull);
	const swirl =
		distance < swirlReach ? strongestSwirl * (1 - distance / swirlReach) : 0;
	return limitSpeed(
		asteroid.velocityX +
			((towardsHoleX * pull - towardsHoleY * swirl) / distance) * seconds,
		asteroid.velocityY +
			((towardsHoleY * pull + towardsHoleX * swirl) / distance) * seconds,
	);
}

function scaleNearHorizon(distance: number) {
	if (distance >= shrinkReach) {
		return 1;
	}
	return Math.max(
		smallestScale,
		(distance - horizonRadius) / (shrinkReach - horizonRadius),
	);
}

export function pullTowardsHole(
	asteroid: Asteroid,
	holeCenter: Point,
	seconds: number,
): Asteroid {
	const { velocityX, velocityY } = pulledVelocity(
		asteroid,
		holeCenter,
		seconds,
	);
	const moved = {
		x: asteroid.x + velocityX * seconds,
		y: asteroid.y + velocityY * seconds,
	};
	return {
		...asteroid,
		...moved,
		velocityX,
		velocityY,
		rotationInDegrees:
			asteroid.rotationInDegrees + asteroid.spinInDegreesPerSecond * seconds,
		scale: scaleNearHorizon(distanceToHole(moved, holeCenter)),
	};
}

export function isSwallowed(asteroid: Asteroid, holeCenter: Point) {
	return distanceToHole(asteroid, holeCenter) < horizonRadius + swallowMargin;
}
