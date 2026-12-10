"use client";

import { HudButton } from "@/components/Hero/components/AsteroidStatus/components/HudButton";
import {
	PlayIcon,
	StopIcon,
} from "@/components/Hero/components/AsteroidStatus/components/HudIcons";

type RoundButtonProps = {
	isPlaying: boolean;
	onStartRound: () => void;
	onStopRound: () => void;
};

export function RoundButton({
	isPlaying,
	onStartRound,
	onStopRound,
}: RoundButtonProps) {
	return (
		<HudButton
			variant="solar"
			pointerEvents="auto"
			onClick={isPlaying ? onStopRound : onStartRound}
		>
			{isPlaying ? <StopIcon /> : <PlayIcon />}
			{isPlaying ? "Stop round" : "Start game"}
		</HudButton>
	);
}
