"use client";

import type { RefObject } from "react";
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
	const isPlaying = scoreAttack.phase === "playing";

	return {
		counts,
		scoreAttack,
		isPlaying,
		isPaused: pause.isPaused && !isPlaying,
		togglePause: pause.togglePause,
		pace: isPlaying ? roundPace : idlePace,
		breakRock: (size: AsteroidSize) => {
			counts.countBrokenRock();
			scoreAttack.scoreRock(size);
		},
	};
}
