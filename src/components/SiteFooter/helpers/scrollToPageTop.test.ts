import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { scrollToPageTop } from "@/components/SiteFooter/helpers/scrollToPageTop";

function stubReducedMotionPreference(prefersReducedMotion: boolean) {
	vi.stubGlobal("matchMedia", (query: string) => ({
		matches:
			query === "(prefers-reduced-motion: reduce)" && prefersReducedMotion,
	}));
}

function addPageTopToPage() {
	const pageTop = document.createElement("div");
	pageTop.tabIndex = -1;
	document.body.append(pageTop);
	return pageTop;
}

describe("scrollToPageTop", () => {
	const scrollTo = vi.fn();

	beforeEach(() => {
		vi.stubGlobal("scrollTo", scrollTo);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		scrollTo.mockReset();
		document.body.innerHTML = "";
	});

	it("scrolls smoothly to the top", () => {
		stubReducedMotionPreference(false);

		scrollToPageTop(addPageTopToPage());

		expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
	});

	it("jumps to the top instantly when the visitor prefers reduced motion", () => {
		stubReducedMotionPreference(true);

		scrollToPageTop(addPageTopToPage());

		expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "instant" });
	});

	it("moves keyboard focus to the top of the page", () => {
		stubReducedMotionPreference(false);
		const pageTop = addPageTopToPage();

		scrollToPageTop(pageTop);

		expect(document.activeElement).toBe(pageTop);
	});
});
