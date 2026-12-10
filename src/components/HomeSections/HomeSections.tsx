import type { ComponentType, ReactNode } from "react";
import { AboutMeWithCommitStats } from "@/components/HomeSections/components/AboutMe/AboutMeWithCommitStats";
import { DevlogPosts } from "@/components/HomeSections/components/DevlogPosts/DevlogPosts";
import {
	HomeSection,
	type HomeSectionProps,
} from "@/components/HomeSections/components/HomeSection";
import { TimelineSection } from "@/components/HomeSections/components/TimelineSection/TimelineSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import { sections } from "@/helpers/sections";

const sectionComponents: Record<string, ComponentType<HomeSectionProps>> = {
	timeline: TimelineSection,
};

const sectionContents: Record<string, ReactNode> = {
	devlog: <DevlogPosts />,
	about: <AboutMeWithCommitStats />,
};

export function HomeSections() {
	return sections.map((section) => {
		const Section = sectionComponents[section.id] ?? HomeSection;
		return (
			<Section
				key={section.id}
				id={section.id}
				{...sectionIntroductions[section.id]}
			>
				{sectionContents[section.id]}
			</Section>
		);
	});
}
