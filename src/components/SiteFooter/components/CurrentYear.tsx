"use client";

import { useSyncExternalStore } from "react";

type CurrentYearProps = {
	yearWhenRendered: number;
};

function neverChanges() {
	return () => {};
}

function readCurrentYear() {
	return new Date().getFullYear();
}

export function CurrentYear({ yearWhenRendered }: CurrentYearProps) {
	const currentYear = useSyncExternalStore(
		neverChanges,
		readCurrentYear,
		() => yearWhenRendered,
	);
	return <>{currentYear}</>;
}
