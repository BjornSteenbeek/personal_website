"use client";

import { Heading, HStack, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { useEffect, useRef } from "react";
import { GamePanel } from "@/components/Hero/components/AsteroidGame/components/GamePanel";
import { CloseIcon } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/components/CloseIcon";
import { LeaderboardScores } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/components/LeaderboardScores";
import { useTopScores } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/hooks/useTopScores";
import { PanelButton } from "@/components/Hero/components/AsteroidGame/components/PanelButton";
import { PlayIcon } from "@/components/Hero/components/AsteroidStatus/components/HudIcons";
import { IconButton } from "@/components/ui/IconButton/IconButton";
import { leaderboardPanelRecipe } from "@/theme/recipes/leaderboardPanel";

type LeaderboardPanelProps = {
	onClose: () => void;
	onStartRound: () => void;
};

export function LeaderboardPanel({
	onClose,
	onStartRound,
}: LeaderboardPanelProps) {
	const styles = useSlotRecipe({ recipe: leaderboardPanelRecipe })();
	const topScores = useTopScores();
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		closeRef.current?.focus();
	}, []);

	return (
		<GamePanel
			variant="board"
			role="dialog"
			aria-labelledby="leaderboard-title"
			top="50%"
			transform="translateY(-50%)"
			pointerEvents="auto"
			gap="18px"
		>
			<HStack justifyContent="space-between" alignItems="flex-start" gap="3">
				<VStack alignItems="flex-start" gap="1.5">
					<Text css={styles.eyebrow}>Asteroid score attack</Text>
					<Heading as="h2" id="leaderboard-title" css={styles.title}>
						Leaderboard
					</Heading>
				</VStack>
				<IconButton
					ref={closeRef}
					variant="ghost"
					aria-label="Close leaderboard"
					onClick={onClose}
				>
					<CloseIcon />
				</IconButton>
			</HStack>
			<LeaderboardScores topScores={topScores} />
			<HStack justifyContent="flex-end" css={styles.footer}>
				<PanelButton variant="solar" gap="2" onClick={onStartRound}>
					<PlayIcon />
					Start game
				</PanelButton>
			</HStack>
		</GamePanel>
	);
}
