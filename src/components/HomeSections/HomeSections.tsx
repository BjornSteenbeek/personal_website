import type { ReactNode } from "react";
import { DevlogPosts } from "@/components/HomeSections/components/DevlogPosts/DevlogPosts";
import { HomeSection } from "@/components/HomeSections/components/HomeSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import { sections } from "@/helpers/sections";

const sectionContents: Record<string, ReactNode> = {
	devlog: <DevlogPosts />,
};

export function HomeSections() {
	return sections.map((section) => (
		<HomeSection
			key={section.id}
			id={section.id}
			{...sectionIntroductions[section.id]}
		>
			{sectionContents[section.id]}
		</HomeSection>
	));
}
