"use client";

import { HStack, Text, useSlotRecipe } from "@chakra-ui/react";
import { HudButton } from "@/components/Hero/components/AsteroidStatus/components/HudButton";
import {
	PlayIcon,
	StopIcon,
} from "@/components/Hero/components/AsteroidStatus/components/HudIcons";
import { LeaderboardButton } from "@/components/Hero/components/AsteroidStatus/components/LeaderboardButton";
import { PauseButton } from "@/components/Hero/components/AsteroidStatus/components/PauseButton";
import { formatCount } from "@/components/Hero/components/AsteroidStatus/helpers/formatCount";
import { asteroidStatusRecipe } from "@/theme/recipes/asteroidStatus";

type AsteroidStatusProps = {
	rocksBroken: number;
	rocksSwallowed: number;
	isPaused: boolean;
	isPlaying: boolean;
	isLeaderboardOpen: boolean;
	onTogglePause: () => void;
	onToggleLeaderboard: () => void;
	onStartRound: () => void;
	onStopRound: () => void;
};

function hintFor(isPaused: boolean, isPlaying: boolean) {
	if (isPlaying) {
		return "Break as many rocks as you can";
	}
	if (isPaused) {
		return null;
	}
	return "Click a rock to break it";
}

export function AsteroidStatus({
	rocksBroken,
	rocksSwallowed,
	isPaused,
	isPlaying,
	isLeaderboardOpen,
	onTogglePause,
	onToggleLeaderboard,
	onStartRound,
	onStopRound,
}: AsteroidStatusProps) {
	const styles = useSlotRecipe({ recipe: asteroidStatusRecipe })();
	const hint = hintFor(isPaused, isPlaying);

	return (
		<HStack
			data-testid="asteroid-status"
			position="relative"
			justifyContent="space-between"
			flexWrap="wrap"
			gap="4"
			paddingBottom="7"
			pointerEvents="none"
			css={styles.root}
		>
			<HStack flexWrap="wrap" columnGap="6" rowGap="2">
				<Text css={styles.label}>
					Rocks broken{" "}
					<Text as="span" css={styles.brokenCount}>
						{formatCount(rocksBroken)}
					</Text>
				</Text>
				<Text css={styles.label}>
					Lost to the void{" "}
					<Text as="span" css={styles.swallowedCount}>
						{formatCount(rocksSwallowed)}
					</Text>
				</Text>
				{hint && <Text css={styles.label}>{hint}</Text>}
			</HStack>
			<HStack flexWrap="wrap" gap="2">
				<LeaderboardButton
					isOpen={isLeaderboardOpen}
					isDisabled={isPlaying}
					onToggle={onToggleLeaderboard}
				/>
				<HudButton
					variant="solar"
					pointerEvents="auto"
					onClick={isPlaying ? onStopRound : onStartRound}
				>
					{isPlaying ? <StopIcon /> : <PlayIcon />}
					{isPlaying ? "Stop round" : "Start game"}
				</HudButton>
				{!isPlaying && (
					<PauseButton isPaused={isPaused} onTogglePause={onTogglePause} />
				)}
			</HStack>
		</HStack>
	);
}
