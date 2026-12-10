import { HStack } from "@chakra-ui/react";
import { TimelineTagChip } from "@/components/HomeSections/components/TimelineSection/components/TimelineTagChip";
import {
	type TimelineTag,
	timelineTagLabels,
} from "@/components/HomeSections/components/TimelineSection/helpers/timelineTags";

const legendTags: readonly TimelineTag[] = ["work", "gameDev", "education"];

export function TimelineLegend() {
	return (
		<HStack as="ul" aria-label="Tags" gap="2" flexWrap="wrap" paddingTop="2">
			{legendTags.map((tag) => (
				<TimelineTagChip as="li" key={tag} tag={tag} size="legend">
					{timelineTagLabels[tag]}
				</TimelineTagChip>
			))}
		</HStack>
	);
}
