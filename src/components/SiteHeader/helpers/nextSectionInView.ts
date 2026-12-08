type SectionVisibilityChange = {
	target: { id: string };
	isIntersecting: boolean;
};

export function nextSectionInView(
	currentSectionId: string | null,
	changes: readonly SectionVisibilityChange[],
) {
	let sectionIdInView = currentSectionId;
	for (const change of changes) {
		if (change.isIntersecting) {
			sectionIdInView = change.target.id;
		} else if (sectionIdInView === change.target.id) {
			sectionIdInView = null;
		}
	}
	return sectionIdInView;
}
