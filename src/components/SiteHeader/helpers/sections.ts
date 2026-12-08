export type Section = {
	id: string;
	label: string;
};

export const sections: readonly Section[] = [
	{ id: "work", label: "Work" },
	{ id: "devlog", label: "Devlog" },
	{ id: "timeline", label: "Timeline" },
	{ id: "about", label: "About" },
];

export const sectionIds = sections.map((section) => section.id);

export function sectionHref(section: Section) {
	return `/#${section.id}`;
}
