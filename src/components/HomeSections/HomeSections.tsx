import { AboutMe } from "@/components/HomeSections/components/AboutMe/AboutMe";
import { HomeSection } from "@/components/HomeSections/components/HomeSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import { sections } from "@/helpers/sections";

function sectionContent(sectionId: string) {
	if (sectionId === "about") {
		return <AboutMe />;
	}
	return undefined;
}

export function HomeSections() {
	return sections.map((section) => (
		<HomeSection
			key={section.id}
			id={section.id}
			{...sectionIntroductions[section.id]}
		>
			{sectionContent(section.id)}
		</HomeSection>
	));
}
