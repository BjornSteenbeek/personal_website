"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nextSectionInView } from "@/components/SiteHeader/helpers/nextSectionInView";

const lineThroughMiddleOfViewport = "-50% 0px -50% 0px";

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
			{ rootMargin: lineThroughMiddleOfViewport },
		);
		for (const sectionElement of sectionElements) {
			observer.observe(sectionElement);
		}
		return () => observer.disconnect();
	}, [sectionIds, pathname]);

	return sectionIdInView;
}
