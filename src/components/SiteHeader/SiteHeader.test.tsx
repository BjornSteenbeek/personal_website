import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";

function renderSiteHeader() {
	render(
		<ChakraProvider>
			<SiteHeader />
		</ChakraProvider>,
	);
	return screen.getByRole("navigation", { name: "Main" });
}

afterEach(cleanup);

describe("SiteHeader", () => {
	it("links the name to the home page", () => {
		const navigation = renderSiteHeader();

		expect(
			within(navigation)
				.getByRole("link", { name: "Björn Steenbeek" })
				.getAttribute("href"),
		).toBe("/");
	});

	it.each([
		["Work", "/#work"],
		["Devlog", "/#devlog"],
		["Timeline", "/#timeline"],
		["About", "/#about"],
	])("links %s to %s", (label, href) => {
		const navigation = renderSiteHeader();

		expect(
			within(navigation)
				.getByRole("link", { name: label })
				.getAttribute("href"),
		).toBe(href);
	});

	it("shows only the name and the four section links", () => {
		const navigation = renderSiteHeader();

		const linkNames = within(navigation)
			.getAllByRole("link")
			.map((link) => link.textContent);

		expect(linkNames).toEqual([
			"Björn Steenbeek",
			"Work",
			"Devlog",
			"Timeline",
			"About",
		]);
	});
});
