import { describe, expect, it } from "vitest";
import {
	comboMultiplier,
	isRoundOver,
	type ScoreAttackRound,
	scoreBonusShip,
	scoreHit,
	startRound,
	tickRound,
} from "@/components/Hero/components/AsteroidGame/helpers/scoreAttackRound";

function hitInQuickSuccession(hitCount: number, round = startRound()) {
	return Array.from({ length: hitCount }).reduce<ScoreAttackRound>(
		(roundSoFar) => scoreHit(tickRound(roundSoFar, 0.5), "large"),
		round,
	);
}

describe("score attack round", () => {
	it("starts with 30 seconds, no score and no combo", () => {
		const round = startRound();

		expect(round.secondsLeft).toBe(30);
		expect(round.score).toBe(0);
		expect(comboMultiplier(round)).toBe(1);
	});

	it.each([
		["large", 20],
		["medium", 50],
		["small", 100],
	] as const)("scores a %s rock as %i points", (size, points) => {
		expect(scoreHit(startRound(), size).score).toBe(points);
	});

	it.each([
		[1, 1],
		[3, 1],
		[4, 2],
		[6, 2],
		[7, 3],
		[10, 4],
		[20, 4],
	])("gives a streak of %i quick hits a ×%i multiplier", (hits, multiplier) => {
		expect(comboMultiplier(hitInQuickSuccession(hits))).toBe(multiplier);
	});

	it("multiplies the points of a hit by the combo it lands in", () => {
		const afterThreeHits = hitInQuickSuccession(3);

		const afterFourthHit = scoreHit(tickRound(afterThreeHits, 0.5), "small");

		expect(afterFourthHit.score - afterThreeHits.score).toBe(200);
	});

	it("keeps the combo for a hit just under 1.2 seconds after the last one", () => {
		const round = hitInQuickSuccession(3);

		const nextHit = scoreHit(tickRound(round, 1.19), "large");

		expect(comboMultiplier(nextHit)).toBe(2);
	});

	it("drops back to ×1 after 1.2 seconds without a hit", () => {
		const round = hitInQuickSuccession(6);

		expect(comboMultiplier(tickRound(round, 1.2))).toBe(1);
	});

	it("scores a destroyed bonus ship as 500 points", () => {
		expect(scoreBonusShip(startRound()).score).toBe(500);
	});

	it("gives a bonus ship 500 points whatever the combo", () => {
		const round = hitInQuickSuccession(10);

		const afterShip = scoreBonusShip(round);

		expect(afterShip.score - round.score).toBe(500);
		expect(comboMultiplier(afterShip)).toBe(comboMultiplier(round));
	});

	it("counts the time down and never below zero", () => {
		const round = tickRound(startRound(), 12.5);

		expect(round.secondsLeft).toBe(17.5);
		expect(isRoundOver(round)).toBe(false);

		const finished = tickRound(round, 20);

		expect(finished.secondsLeft).toBe(0);
		expect(isRoundOver(finished)).toBe(true);
	});
});
