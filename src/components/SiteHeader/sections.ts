export type Section = {
	id: string;
	label: string;
};

export const SECTIONS: readonly Section[] = [
	{ id: "work", label: "Work" },
	{ id: "devlog", label: "Devlog" },
	{ id: "timeline", label: "Timeline" },
	{ id: "about", label: "About" },
];

export function sectionHref(section: Section) {
	return `/#${section.id}`;
}
