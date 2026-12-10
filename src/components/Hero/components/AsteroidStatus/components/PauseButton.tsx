"use client";

import { chakra } from "@chakra-ui/react";
import { hudButtonRecipe } from "@/theme/recipes/hudButton";

const HudButton = chakra("button", hudButtonRecipe, {
	defaultProps: { type: "button" },
});

function PlayIcon() {
	return (
		<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
			<path d="M6 4l14 8-14 8z" fill="currentColor" />
		</svg>
	);
}

function PauseIcon() {
	return (
		<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
			<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
		</svg>
	);
}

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
