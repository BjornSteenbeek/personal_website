"use client";

import { HudButton } from "@/components/Hero/components/AsteroidStatus/components/HudButton";
import { TrophyIcon } from "@/components/Hero/components/AsteroidStatus/components/HudIcons";

type LeaderboardButtonProps = {
	isOpen: boolean;
	isDisabled: boolean;
	onToggle: () => void;
};

export function LeaderboardButton({
	isOpen,
	isDisabled,
	onToggle,
}: LeaderboardButtonProps) {
	return (
		<HudButton
			pointerEvents="auto"
			aria-expanded={isOpen}
			disabled={isDisabled}
			onClick={onToggle}
		>
			<TrophyIcon />
			Leaderboard
		</HudButton>
	);
}
