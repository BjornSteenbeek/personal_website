import type { AsteroidSize } from "@/components/Hero/components/AsteroidField/helpers/asteroid";

export type ScoreAttackRound = {
	secondsLeft: number;
	score: number;
	hitStreak: number;
	secondsSinceLastHit: number;
};

export const roundLengthInSeconds = 30;

const comboWindowInSeconds = 1.2;
const hitsPerMultiplierStep = 3;
const highestMultiplier = 4;

const bonusShipPoints = 500;

const pointsPerRock: Record<AsteroidSize, number> = {
	large: 20,
	medium: 50,
	small: 100,
};

export function startRound(): ScoreAttackRound {
	return {
		secondsLeft: roundLengthInSeconds,
		score: 0,
		hitStreak: 0,
		secondsSinceLastHit: Number.POSITIVE_INFINITY,
	};
}

function isWithinComboWindow(secondsSinceLastHit: number) {
	return secondsSinceLastHit < comboWindowInSeconds;
}

export function comboMultiplier(round: ScoreAttackRound) {
	if (round.hitStreak === 0) {
		return 1;
	}
	const steps = Math.floor((round.hitStreak - 1) / hitsPerMultiplierStep);
	return Math.min(highestMultiplier, 1 + steps);
}

export function tickRound(
	round: ScoreAttackRound,
	seconds: number,
): ScoreAttackRound {
	const secondsSinceLastHit = round.secondsSinceLastHit + seconds;
	return {
		...round,
		secondsLeft: Math.max(0, round.secondsLeft - seconds),
		secondsSinceLastHit,
		hitStreak: isWithinComboWindow(secondsSinceLastHit) ? round.hitStreak : 0,
	};
}

export function scoreHit(
	round: ScoreAttackRound,
	size: AsteroidSize,
): ScoreAttackRound {
	const hitStreak = isWithinComboWindow(round.secondsSinceLastHit)
		? round.hitStreak + 1
		: 1;
	const roundWithHit = { ...round, hitStreak, secondsSinceLastHit: 0 };
	return {
		...roundWithHit,
		score: round.score + pointsPerRock[size] * comboMultiplier(roundWithHit),
	};
}

export function scoreBonusShip(round: ScoreAttackRound): ScoreAttackRound {
	return { ...round, score: round.score + bonusShipPoints };
}

export function isRoundOver(round: ScoreAttackRound) {
	return round.secondsLeft <= 0;
}
