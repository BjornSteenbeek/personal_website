import {
	Box,
	HStack,
	SimpleGrid,
	Text,
	useSlotRecipe,
	VStack,
} from "@chakra-ui/react";
import { CommitStat } from "@/components/HomeSections/components/AboutMe/components/CommitStat";
import { formatCommitStats } from "@/components/HomeSections/components/AboutMe/helpers/formatCommitStats";
import type { CommitStats } from "@/helpers/commitStats/commitStats";
import { currentlyCardRecipe } from "@/theme/recipes/currentlyCard";

type CurrentlyCardProps = {
	commitStats: CommitStats | null;
};

export function CurrentlyCard({ commitStats }: CurrentlyCardProps) {
	const styles = useSlotRecipe({ recipe: currentlyCardRecipe })();
	const formattedStats = formatCommitStats(commitStats);

	return (
		<VStack
			as="aside"
			aria-label="Currently"
			alignItems="stretch"
			flex="1 1 280px"
			maxWidth="360px"
			gap="4.5"
			css={styles.root}
		>
			<HStack gap="2.5">
				<Box aria-hidden css={styles.pulse} />
				<Text as="span" css={styles.heading}>
					Currently
				</Text>
			</HStack>
			<VStack alignItems="flex-start" gap="1.5" css={styles.workingOn}>
				<Text as="span" css={styles.label}>
					Working on
				</Text>
				<Text as="span" css={styles.project}>
					A space horror game in 3D
				</Text>
				<Text as="span" css={styles.note}>
					Made in Godot. Progress shows up in the devlog.
				</Text>
			</VStack>
			<VStack alignItems="stretch" gap="3">
				<Text id="commits-label" as="span" css={styles.label}>
					Commits
				</Text>
				<SimpleGrid
					as="ul"
					aria-labelledby="commits-label"
					columns={2}
					gap="3"
					listStyle="none"
				>
					<CommitStat
						value={formattedStats.total}
						caption="total"
						isHighlighted
					/>
					<CommitStat
						value={formattedStats.averagePerDay}
						caption="per day on average"
					/>
				</SimpleGrid>
			</VStack>
		</VStack>
	);
}
