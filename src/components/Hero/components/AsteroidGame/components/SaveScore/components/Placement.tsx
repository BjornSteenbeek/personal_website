"use client";

import { Text, useSlotRecipe } from "@chakra-ui/react";
import { leaderboardSize } from "@/helpers/leaderboard/leaderboardSize";
import { roundOverRecipe } from "@/theme/recipes/roundOver";

type PlacementProps = {
	rank: number;
};

export function Placement({ rank }: PlacementProps) {
	const styles = useSlotRecipe({ recipe: roundOverRecipe })();
	const isInTopTen = rank <= leaderboardSize;

	return (
		<Text role="status" css={styles.placement}>
			You placed #{rank}
			{isInTopTen && (
				<Text as="span" css={styles.topTen}>
					{" "}
					Top 10!
				</Text>
			)}
		</Text>
	);
}
