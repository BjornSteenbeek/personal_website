"use client";

import { Box, Grid, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import { TimelineTagChip } from "@/components/HomeSections/components/TimelineSection/components/TimelineTagChip";
import { milestoneMarker } from "@/components/HomeSections/components/TimelineSection/helpers/milestoneMarker";
import type { Milestone } from "@/components/HomeSections/components/TimelineSection/helpers/milestones";
import { timelineTagLabels } from "@/components/HomeSections/components/TimelineSection/helpers/timelineTags";
import { timelineEntryRecipe } from "@/theme/recipes/timelineEntry";

type TimelineEntryProps = {
	milestone: Milestone;
	isLast: boolean;
};

export function TimelineEntry({ milestone, isLast }: TimelineEntryProps) {
	const styles = useSlotRecipe({ recipe: timelineEntryRecipe })({
		marker: milestoneMarker(milestone),
		tag: milestone.tag,
	});

	return (
		<Grid
			as="li"
			templateColumns={{
				base: "24px minmax(0, 1fr)",
				md: "96px 24px minmax(0, 1fr)",
			}}
			templateAreas={{
				base: `"marker period" "marker content"`,
				md: `"period marker content"`,
			}}
			columnGap="4"
			rowGap="1"
			css={styles.root}
		>
			<Text gridArea="period" css={styles.period}>
				{milestone.period}
			</Text>
			<VStack gridArea="marker" gap="1.5" aria-hidden="true">
				<Box data-testid="timeline-dot" css={styles.dot} />
				{!isLast && <Box data-testid="timeline-line" css={styles.line} />}
			</VStack>
			<VStack gridArea="content" alignItems="flex-start" gap="1.5">
				<Text as="h3" css={styles.title}>
					{milestone.title}
				</Text>
				<Text css={styles.text}>{milestone.text}</Text>
				<TimelineTagChip tag={milestone.tag} marginTop="1">
					{timelineTagLabels[milestone.tag]}
				</TimelineTagChip>
			</VStack>
		</Grid>
	);
}
