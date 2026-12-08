import { HomeSection } from "@/components/HomeSections/components/HomeSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import { sections } from "@/helpers/sections";

export function HomeSections() {
	return sections.map((section) => (
		<HomeSection
			key={section.id}
			id={section.id}
			{...sectionIntroductions[section.id]}
		/>
	));
}
