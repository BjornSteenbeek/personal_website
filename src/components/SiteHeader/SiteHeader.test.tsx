import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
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
	it("is the top of the page that back to top moves focus to", () => {
		renderSiteHeader();

		const header = screen.getByRole("banner");

		expect(header.id).toBe("top");
		expect(header.getAttribute("tabindex")).toBe("-1");
	});

	it("links the name to the home page", () => {
		const navigation = renderSiteHeader();

		expect(
			within(navigation)
				.getByRole("link", { name: "Björn Steenbeek" })
				.getAttribute("href"),
		).toBe("/");
	});

	it.each([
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

	it("shows only the name and the three section links", () => {
		const navigation = renderSiteHeader();

		const linkNames = within(navigation)
			.getAllByRole("link")
			.map((link) => link.textContent);

		expect(linkNames).toEqual([
			"Björn Steenbeek",
			"Devlog",
			"Timeline",
			"About",
		]);
	});
});

describe("SiteHeader mobile menu", () => {
	const includingElementsHiddenOnDesktop = { hidden: true };

	function menuButton() {
		return screen.getByLabelText("Menu", { selector: "button" });
	}

	function openedMenu() {
		const menuId = menuButton().getAttribute("aria-controls") ?? "";
		return document.getElementById(menuId) as HTMLElement;
	}

	async function expectMenuToBeOpen(isOpen: boolean) {
		await waitFor(() =>
			expect(menuButton().getAttribute("aria-expanded")).toBe(String(isOpen)),
		);
	}

	function linksInMenu() {
		const menu = openedMenu();
		if (menu.hidden) {
			return [];
		}
		return within(menu)
			.getAllByRole("link", includingElementsHiddenOnDesktop)
			.map((link) => link.textContent);
	}

	it("starts closed", async () => {
		renderSiteHeader();

		await expectMenuToBeOpen(false);
		expect(linksInMenu()).toEqual([]);
	});

	it("shows the section links when the menu button is pressed", async () => {
		renderSiteHeader();

		fireEvent.click(menuButton());

		await expectMenuToBeOpen(true);
		expect(linksInMenu()).toEqual(["Devlog", "Timeline", "About"]);
	});

	it("closes when the menu button is pressed again", async () => {
		renderSiteHeader();
		fireEvent.click(menuButton());
		await expectMenuToBeOpen(true);

		fireEvent.click(menuButton());

		await expectMenuToBeOpen(false);
	});

	it("closes after following a link in the menu", async () => {
		renderSiteHeader();
		fireEvent.click(menuButton());
		await expectMenuToBeOpen(true);

		fireEvent.click(
			within(openedMenu()).getByText("Timeline", { selector: "a" }),
		);

		await expectMenuToBeOpen(false);
	});

	it("closes on Escape", async () => {
		renderSiteHeader();
		fireEvent.click(menuButton());
		await expectMenuToBeOpen(true);

		fireEvent.keyDown(screen.getByRole("navigation", { name: "Main" }), {
			key: "Escape",
		});

		await expectMenuToBeOpen(false);
	});
});

describe("SiteHeader section highlight", () => {
	const fakeObserver: {
		reportVisibilityChanges: IntersectionObserverCallback;
	} = { reportVisibilityChanges: () => {} };

	class FakeIntersectionObserver {
		constructor(callback: IntersectionObserverCallback) {
			fakeObserver.reportVisibilityChanges = callback;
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
			fakeObserver.reportVisibilityChanges(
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
				.getByRole("link", { name: "Timeline" })
				.hasAttribute("aria-current"),
		).toBe(false);
	});
});
