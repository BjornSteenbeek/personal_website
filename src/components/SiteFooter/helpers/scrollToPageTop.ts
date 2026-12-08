function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToPageTop(pageTop: HTMLElement) {
	window.scrollTo({
		top: 0,
		behavior: prefersReducedMotion() ? "instant" : "smooth",
	});
	pageTop.focus({ preventScroll: true });
}
