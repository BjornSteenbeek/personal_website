"use client";

import { useRef, useState } from "react";
import type { AsteroidSize } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	comboMultiplier,
	isRoundOver,
	type ScoreAttackRound,
	scoreBonusShip,
	scoreHit,
	startRound,
	tickRound,
} from "@/components/Hero/components/AsteroidGame/helpers/scoreAttackRound";
import { useEscapeKey } from "@/components/Hero/components/AsteroidGame/hooks/useEscapeKey";
import { useRoundClock } from "@/components/Hero/components/AsteroidGame/hooks/useRoundClock";

export type RoundPhase = "idle" | "playing" | "finished";

function tenthsLeft(round: ScoreAttackRound) {
	return Math.ceil(round.secondsLeft * 10);
}

function looksTheSame(shown: ScoreAttackRound, next: ScoreAttackRound) {
	return (
		shown.score === next.score &&
		comboMultiplier(shown) === comboMultiplier(next) &&
		tenthsLeft(shown) === tenthsLeft(next)
	);
}

export type ScoreAttack = ReturnType<typeof useScoreAttack>;

export function useScoreAttack(isHeroVisible: boolean) {
	const [phase, setPhase] = useState<RoundPhase>("idle");
	const roundRef = useRef(startRound());
	const [shownRound, setShownRound] = useState(roundRef.current);
	const isPlaying = phase === "playing";

	function showRound(round: ScoreAttackRound) {
		roundRef.current = round;
		setShownRound((shown) => (looksTheSame(shown, round) ? shown : round));
	}

	function beginRound() {
		showRound(startRound());
		setPhase("playing");
	}

	function stopRound() {
		showRound(startRound());
		setPhase("idle");
	}

	useRoundClock(isPlaying && isHeroVisible, (seconds) => {
		const round = tickRound(roundRef.current, seconds);
		showRound(round);
		if (isRoundOver(round)) {
			setPhase("finished");
		}
	});

	useEscapeKey(isPlaying, stopRound);

	return {
		phase,
		round: shownRound,
		beginRound,
		stopRound,
		leaveResult: () => setPhase("idle"),
		scoreRock: (size: AsteroidSize) => {
			if (isPlaying) {
				showRound(scoreHit(roundRef.current, size));
			}
		},
		scoreBonusShip: () => {
			if (isPlaying) {
				showRound(scoreBonusShip(roundRef.current));
			}
		},
	};
}
