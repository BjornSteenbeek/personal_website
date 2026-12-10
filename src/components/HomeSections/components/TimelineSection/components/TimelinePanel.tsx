"use client";

import { Box, chakra, VStack } from "@chakra-ui/react";
import { TimelineEntry } from "@/components/HomeSections/components/TimelineSection/components/TimelineEntry";
import { milestones } from "@/components/HomeSections/components/TimelineSection/helpers/milestones";
import { timelineCornerRecipe } from "@/theme/recipes/timelineCorner";
import { timelinePanelRecipe } from "@/theme/recipes/timelinePanel";

const Panel = chakra("div", timelinePanelRecipe);
const Corner = chakra("span", timelineCornerRecipe);
const cornerPlacements = [
	"topStart",
	"topEnd",
	"bottomStart",
	"bottomEnd",
] as const;

export function TimelinePanel() {
	return (
		<Panel>
			<Box aria-hidden="true">
				{cornerPlacements.map((placement) => (
					<Corner key={placement} placement={placement} />
				))}
			</Box>
			<VStack as="ol" alignItems="stretch" gap="0" aria-label="Milestones">
				{milestones.map((milestone, index) => (
					<TimelineEntry
						key={milestone.title}
						milestone={milestone}
						isLast={index === milestones.length - 1}
					/>
				))}
			</VStack>
		</Panel>
	);
}
