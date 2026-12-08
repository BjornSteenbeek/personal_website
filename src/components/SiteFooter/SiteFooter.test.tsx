import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";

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
