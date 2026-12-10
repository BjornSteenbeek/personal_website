import { AboutMe } from "@/components/HomeSections/components/AboutMe/AboutMe";
import { HomeSection } from "@/components/HomeSections/components/HomeSection";
import { sectionIntroductions } from "@/components/HomeSections/helpers/sectionIntroductions";
import type { CommitStats } from "@/helpers/github/commitStats";
import { sections } from "@/helpers/sections";

type HomeSectionsProps = {
	commitStats: CommitStats | null;
};

export function HomeSections({ commitStats }: HomeSectionsProps) {
	function sectionContent(sectionId: string) {
		if (sectionId === "about") {
			return <AboutMe commitStats={commitStats} />;
		}
		return undefined;
	}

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
