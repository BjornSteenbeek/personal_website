"use client";

import { Box, List, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { LeaderboardRow } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/components/LeaderboardRow";
import type { TopScores } from "@/components/Hero/components/AsteroidGame/components/LeaderboardPanel/helpers/fetchTopScores";
import { leaderboardPanelRecipe } from "@/theme/recipes/leaderboardPanel";

type LeaderboardScoresProps = {
	topScores: TopScores;
};

function messageFor(topScores: TopScores) {
	if (topScores.status === "loading") {
		return "Loading scores…";
	}
	if (topScores.status === "unavailable") {
		return "The leaderboard is unavailable right now. Try again later.";
	}
	return "No scores yet. Start a round and set the first one.";
}

export function LeaderboardScores({ topScores }: LeaderboardScoresProps) {
	const styles = useSlotRecipe({ recipe: leaderboardPanelRecipe })();

	if (topScores.status !== "loaded" || topScores.entries.length === 0) {
		return (
			<Text role="status" css={styles.message}>
				{messageFor(topScores)}
			</Text>
		);
	}
	return (
		<VStack alignItems="stretch" gap="0">
			<Box aria-hidden="true" css={styles.columns}>
				<span>#</span>
				<span>Name</span>
				<span>Score</span>
			</Box>
			<List.Root as="ol" variant="plain" gap="0" aria-label="Top 10 scores">
				{topScores.entries.map((entry, index) => (
					<LeaderboardRow key={entry.id} entry={entry} rank={index + 1} />
				))}
			</List.Root>
		</VStack>
	);
}
