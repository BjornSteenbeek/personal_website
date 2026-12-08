type SectionVisibilityChange = {
	target: { id: string };
	isIntersecting: boolean;
};

function applyVisibilityChange(
	sectionIdInView: string | null,
	change: SectionVisibilityChange,
) {
	if (change.isIntersecting) {
		return change.target.id;
	}
	if (change.target.id === sectionIdInView) {
		return null;
	}
	return sectionIdInView;
}

export function nextSectionInView(
	currentSectionId: string | null,
	changes: readonly SectionVisibilityChange[],
) {
	return changes.reduce<string | null>(applyVisibilityChange, currentSectionId);
}
