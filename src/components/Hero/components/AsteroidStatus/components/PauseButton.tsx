"use client";

import { HudButton } from "@/components/Hero/components/AsteroidStatus/components/HudButton";
import {
	PauseIcon,
	PlayIcon,
} from "@/components/Hero/components/AsteroidStatus/components/HudIcons";

type PauseButtonProps = {
	isPaused: boolean;
	onTogglePause: () => void;
};

export function PauseButton({ isPaused, onTogglePause }: PauseButtonProps) {
	return (
		<HudButton
			aria-pressed={isPaused}
			pointerEvents="auto"
			onClick={onTogglePause}
		>
			{isPaused ? <PlayIcon /> : <PauseIcon />}
			{isPaused ? "Resume asteroids" : "Pause asteroids"}
		</HudButton>
	);
}
