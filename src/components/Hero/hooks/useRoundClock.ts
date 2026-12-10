"use client";

import { useEffect, useEffectEvent } from "react";
import { startAnimationLoop } from "@/components/Hero/helpers/startAnimationLoop";

const longestTickInSeconds = 1;

export function useRoundClock(
	isRunning: boolean,
	onTick: (secondsSinceLastTick: number) => void,
) {
	const tick = useEffectEvent(onTick);

	useEffect(() => {
		if (!isRunning) {
			return;
		}
		return startAnimationLoop(tick, longestTickInSeconds);
	}, [isRunning]);
}
