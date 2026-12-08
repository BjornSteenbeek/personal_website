import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

function renderSiteFooter() {
	render(
		<ChakraProvider>
			<SiteFooter />
		</ChakraProvider>,
	);
	return screen.getByRole("contentinfo");
}

afterEach(() => {
	cleanup();
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe("SiteFooter", () => {
	it("shows the copyright line with the current year", () => {
		vi.useFakeTimers({ toFake: ["Date"] });
		vi.setSystemTime(new Date("2031-03-14T12:00:00Z"));

		const footer = renderSiteFooter();

		expect(footer.textContent).toContain(
			"© 2031 Björn Steenbeek · Built with too many asteroids and one black hole.",
		);
	});

	it("hides the black-hole mark from screen readers", () => {
		const footer = renderSiteFooter();

		expect(footer.querySelector("svg")?.getAttribute("aria-hidden")).toBe(
			"true",
		);
	});
});

describe("SiteFooter back to top link", () => {
	function renderPageWithFooter() {
		render(
			<ChakraProvider>
				<SiteHeader />
				<SiteFooter />
			</ChakraProvider>,
		);
		return within(screen.getByRole("contentinfo")).getByRole("link", {
			name: "Back to top",
		});
	}

	it("links to the top of the page", () => {
		const backToTopLink = renderPageWithFooter();

		expect(backToTopLink.getAttribute("href")).toBe("#top");
	});

	it("scrolls to the top and moves focus to the header when clicked", () => {
		const scrollTo = vi.fn();
		vi.stubGlobal("scrollTo", scrollTo);
		vi.stubGlobal("matchMedia", () => ({ matches: false }));
		const backToTopLink = renderPageWithFooter();

		fireEvent.click(backToTopLink);

		expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
		expect(document.activeElement?.tagName).toBe("HEADER");
	});
});
