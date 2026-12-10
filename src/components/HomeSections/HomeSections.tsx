import type { ComponentType } from "react";
import {
	HomeSection,
	type HomeSectionProps,
} from "@/components/HomeSections/components/HomeSection";
import { TimelineSection } from "@/components/HomeSections/components/TimelineSection/TimelineSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import { sections } from "@/helpers/sections";

const sectionsWithContent: Record<string, ComponentType<HomeSectionProps>> = {
	timeline: TimelineSection,
};

export function HomeSections() {
	return sections.map((section) => {
		const Section = sectionsWithContent[section.id] ?? HomeSection;
		return (
			<Section
				key={section.id}
				id={section.id}
				{...sectionIntroductions[section.id]}
			/>
		);
	});
}
