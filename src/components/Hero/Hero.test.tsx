import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { Hero } from "@/components/Hero/Hero";

function renderHero() {
	render(
		<ChakraProvider>
			<Hero />
		</ChakraProvider>,
	);
	return screen.getByRole("region", {
		name: "I build games that pull you in.",
	});
}

afterEach(cleanup);

describe("Hero", () => {
	it("introduces Björn with the eyebrow, heading and intro text", () => {
		const hero = renderHero();

		expect(
			within(hero).getByText(
				"Fullstack developer by day · Game developer at night",
			),
		).toBeDefined();
		expect(within(hero).getByRole("heading", { level: 1 }).textContent).toBe(
			"I build games that pull you in.",
		);
		expect(hero.textContent).toContain(
			"and at night I'm making a space horror game in 3D.",
		);
	});

	it("leaves the game name placeholder out of the text", () => {
		const hero = renderHero();

		expect(hero.textContent).not.toContain("[GAME NAME]");
	});

	it.each([
		["Read the devlog", "#devlog"],
		["About me", "#about"],
	])("links %s to %s", (name, href) => {
		const hero = renderHero();

		expect(within(hero).getByRole("link", { name }).getAttribute("href")).toBe(
			href,
		);
	});

	it("draws a starfield behind the content that screen readers skip", () => {
		const hero = renderHero();

		const starfield = within(hero).getByTestId("starfield");

		expect(starfield.getAttribute("aria-hidden")).toBe("true");
		expect(starfield.children).toHaveLength(130);
	});
});
