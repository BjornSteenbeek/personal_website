"use client";

import { type RefObject, useState } from "react";
import type { AsteroidSize } from "@/components/Hero/components/AsteroidField/helpers/asteroid";
import {
	idlePace,
	roundPace,
} from "@/components/Hero/components/AsteroidField/helpers/asteroidField";
import { useScoreAttack } from "@/components/Hero/components/AsteroidGame/hooks/useScoreAttack";
import { useAsteroidCounts } from "@/components/Hero/hooks/useAsteroidCounts";
import { useHeroPause } from "@/components/Hero/hooks/useHeroPause";
import { useShouldAnimate } from "@/components/Hero/hooks/useShouldAnimate";

export function useHeroGame(heroRef: RefObject<HTMLElement | null>) {
	const counts = useAsteroidCounts();
	const pause = useHeroPause();
	const isHeroVisible = useShouldAnimate(heroRef, false);
	const scoreAttack = useScoreAttack(isHeroVisible);
	const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
	const isPlaying = scoreAttack.phase === "playing";

	function openLeaderboard() {
		scoreAttack.leaveResult();
		setIsLeaderboardOpen(true);
	}

	return {
		counts,
		scoreAttack,
		isPlaying,
		isLeaderboardOpen,
		isAwayFromHeroText: scoreAttack.phase !== "idle" || isLeaderboardOpen,
		isPaused: pause.isPaused && !isPlaying,
		togglePause: pause.togglePause,
		pace: isPlaying ? roundPace : idlePace,
		toggleLeaderboard: () => {
			if (isLeaderboardOpen) {
				setIsLeaderboardOpen(false);
				return;
			}
			openLeaderboard();
		},
		closeLeaderboard: () => setIsLeaderboardOpen(false),
		startRound: () => {
			setIsLeaderboardOpen(false);
			scoreAttack.beginRound();
		},
		breakRock: (size: AsteroidSize) => {
			counts.countBrokenRock();
			scoreAttack.scoreRock(size);
		},
	};
}
