import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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

describe("SiteHeader section highlight", () => {
	let reportVisibilityChanges: IntersectionObserverCallback = () => {};

	class FakeIntersectionObserver {
		constructor(callback: IntersectionObserverCallback) {
			reportVisibilityChanges = callback;
		}
		observe() {}
		disconnect() {}
	}

	function addSectionToPage(id: string) {
		const section = document.createElement("section");
		section.id = id;
		document.body.append(section);
		return section;
	}

	function sectionEntersView(section: HTMLElement) {
		act(() => {
			reportVisibilityChanges(
				[
					{
						target: section,
						isIntersecting: true,
					} as unknown as IntersectionObserverEntry,
				],
				{} as IntersectionObserver,
			);
		});
	}

	beforeEach(() => {
		vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		document.body.innerHTML = "";
	});

	it("highlights no link while no section is in view", () => {
		const navigation = renderSiteHeader();

		expect(navigation.querySelectorAll("[aria-current]").length).toBe(0);
	});

	it("marks the link of the section in view as current", () => {
		const devlogSection = addSectionToPage("devlog");
		const navigation = renderSiteHeader();

		sectionEntersView(devlogSection);

		expect(
			within(navigation)
				.getByRole("link", { name: "Devlog" })
				.getAttribute("aria-current"),
		).toBe("location");
		expect(
			within(navigation)
				.getByRole("link", { name: "Work" })
				.hasAttribute("aria-current"),
		).toBe(false);
	});
});
