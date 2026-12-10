"use client";

import { type RefObject, useEffect, useState } from "react";

export function useIsOnScreen(elementRef: RefObject<HTMLElement | null>) {
	const [isOnScreen, setIsOnScreen] = useState(true);

	useEffect(() => {
		const element = elementRef.current;
		const canWatchElement =
			typeof IntersectionObserver !== "undefined" && element !== null;
		if (!canWatchElement) {
			return;
		}
		const observer = new IntersectionObserver(([change]) => {
			setIsOnScreen(change.isIntersecting);
		});
		observer.observe(element);
		return () => observer.disconnect();
	}, [elementRef]);

	return isOnScreen;
}
