"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINE_THROUGH_MIDDLE_OF_VIEWPORT = "-50% 0px -50% 0px";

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

function findSectionElements(sectionIds: readonly string[]) {
	return sectionIds
		.map((sectionId) => document.getElementById(sectionId))
		.filter((element) => element !== null);
}

export function useSectionInView(sectionIds: readonly string[]) {
	const pathname = usePathname();
	const [sectionIdInView, setSectionIdInView] = useState<string | null>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: each page renders its own sections, so they are looked up again after navigating
	useEffect(() => {
		setSectionIdInView(null);
		const sectionElements = findSectionElements(sectionIds);
		const canWatchSections =
			typeof IntersectionObserver !== "undefined" && sectionElements.length > 0;
		if (!canWatchSections) {
			return;
		}

		const observer = new IntersectionObserver(
			(changes) => {
				setSectionIdInView((currentSectionId) =>
					nextSectionInView(currentSectionId, changes),
				);
			},
			{ rootMargin: LINE_THROUGH_MIDDLE_OF_VIEWPORT },
		);
		for (const sectionElement of sectionElements) {
			observer.observe(sectionElement);
		}
		return () => observer.disconnect();
	}, [sectionIds, pathname]);

	return sectionIdInView;
}
