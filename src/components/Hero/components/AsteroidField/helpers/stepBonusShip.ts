import type { Random } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import type {
	AsteroidField,
	FieldPace,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import {
	flyBonusShip,
	hasLeftField,
	launchBonusShip,
} from "@/components/Hero/components/AsteroidField/helpers/bonusShip";

const firstShipWait = { shortest: 5, spread: 7 };
const nextShipWait = { shortest: 13, spread: 6 };

function pickWait(wait: { shortest: number; spread: number }, random: Random) {
	return wait.shortest + random() * wait.spread;
}

function shipStillInField(field: AsteroidField, seconds: number) {
	if (!field.bonusShip) {
		return null;
	}
	const flown = flyBonusShip(field.bonusShip, seconds);
	return hasLeftField(flown, field) ? null : flown;
}

export function stepBonusShip(
	field: AsteroidField,
	seconds: number,
	pace: FieldPace,
	random: Random,
): AsteroidField {
	if (!pace.hasBonusShips) {
		return { ...field, bonusShip: null, secondsUntilBonusShip: null };
	}
	const bonusShip = shipStillInField(field, seconds);
	if (field.secondsUntilBonusShip === null) {
		return {
			...field,
			bonusShip,
			secondsUntilBonusShip: pickWait(firstShipWait, random),
		};
	}
	const secondsUntilBonusShip = field.secondsUntilBonusShip - seconds;
	const isTimeForShip = secondsUntilBonusShip <= 0 && !bonusShip;
	if (!isTimeForShip) {
		return { ...field, bonusShip, secondsUntilBonusShip };
	}
	return {
		...field,
		bonusShip: launchBonusShip(field, random),
		secondsUntilBonusShip: pickWait(nextShipWait, random),
	};
}
