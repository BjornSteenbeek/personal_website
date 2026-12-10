import {
	HomeSection,
	type HomeSectionProps,
} from "@/components/HomeSections/components/HomeSection";
import { LinkedInTimelineLink } from "@/components/HomeSections/components/TimelineSection/components/LinkedInTimelineLink";
import { TimelineLegend } from "@/components/HomeSections/components/TimelineSection/components/TimelineLegend";
import { TimelinePanel } from "@/components/HomeSections/components/TimelineSection/components/TimelinePanel";

export function TimelineSection(props: HomeSectionProps) {
	return (
		<HomeSection
			layout="sideBySide"
			introductionExtras={
				<>
					<TimelineLegend />
					<LinkedInTimelineLink />
				</>
			}
			{...props}
		>
			<TimelinePanel />
		</HomeSection>
	);
}
