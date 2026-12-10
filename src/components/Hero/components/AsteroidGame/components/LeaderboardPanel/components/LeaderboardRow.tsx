"use client";

import { chakra, Text, useSlotRecipe } from "@chakra-ui/react";
import type { LeaderboardEntry } from "@/helpers/leaderboard/leaderboardEntry";
import { leaderboardPanelRecipe } from "@/theme/recipes/leaderboardPanel";
import { leaderboardRowRecipe } from "@/theme/recipes/leaderboardRow";

const podiumPlaces = ["first", "second", "third"] as const;

type LeaderboardRowProps = {
	entry: LeaderboardEntry;
	rank: number;
};

export function LeaderboardRow({ entry, rank }: LeaderboardRowProps) {
	const panel = useSlotRecipe({ recipe: leaderboardPanelRecipe })();
	const styles = useSlotRecipe({ recipe: leaderboardRowRecipe })({
		place: podiumPlaces[rank - 1] ?? "other",
	});

	return (
		<chakra.li css={panel.row}>
			<Text as="span" css={styles.rank}>
				{String(rank).padStart(2, "0")}
			</Text>
			<Text as="span" css={styles.name}>
				{entry.name}
			</Text>
			<Text as="span" css={styles.score}>
				{entry.score.toLocaleString("en-US")}
			</Text>
		</chakra.li>
	);
}
