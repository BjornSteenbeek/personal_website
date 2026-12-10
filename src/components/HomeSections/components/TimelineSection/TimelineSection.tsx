import {
	HomeSection,
	type HomeSectionProps,
} from "@/components/HomeSections/components/HomeSection";
import { TimelinePanel } from "@/components/HomeSections/components/TimelineSection/components/TimelinePanel";

export function TimelineSection(props: HomeSectionProps) {
	return (
		<HomeSection layout="sideBySide" {...props}>
			<TimelinePanel />
		</HomeSection>
	);
}
