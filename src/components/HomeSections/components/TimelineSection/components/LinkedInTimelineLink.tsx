"use client";

import { chakra, VisuallyHidden } from "@chakra-ui/react";
import { ExternalLinkIcon } from "@/components/HomeSections/components/TimelineSection/components/ExternalLinkIcon";
import { timelineLinkRecipe } from "@/theme/recipes/timelineLink";

const TimelineLink = chakra("a", timelineLinkRecipe);

export function LinkedInTimelineLink() {
	return (
		<TimelineLink
			href="https://www.linkedin.com/in/bj%C3%B6rn-steenbeek/"
			target="_blank"
			rel="noopener noreferrer"
		>
			Full timeline on LinkedIn
			<VisuallyHidden> (opens in a new tab)</VisuallyHidden>
			<ExternalLinkIcon />
		</TimelineLink>
	);
}
