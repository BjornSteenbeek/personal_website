import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { AboutMe } from "@/components/HomeSections/components/AboutMe/AboutMe";
import type { CommitStats } from "@/helpers/commitStats/commitStats";

function renderAboutMe(
	commitStats: CommitStats | null = { total: 1234, averagePerDay: 0.46 },
) {
	render(
		<ChakraProvider>
			<AboutMe commitStats={commitStats} />
		</ChakraProvider>,
	);
}

function commitNumbers() {
	const commits = screen.getByRole("list", { name: "Commits" });
	return within(commits)
		.getAllByRole("listitem")
		.map((stat) => stat.textContent);
}

afterEach(cleanup);

describe("AboutMe", () => {
	it("shows the portrait", () => {
		renderAboutMe();

		const portrait = screen.getByRole("img", {
			name: "Portrait of Björn Steenbeek",
		});

		expect(portrait.getAttribute("src")).toContain("portrait.png");
	});

	it("introduces Björn in two paragraphs", () => {
		renderAboutMe();

		expect(
			screen.getByText(
				"By day I'm a fullstack developer at Enrise, working in TypeScript and PHP. By night I swap the browser for Godot and work on a space horror game in 3D.",
			),
		).toBeDefined();
		expect(
			screen.getByText(
				"Making something from nothing drives me to make something, I love the journey and the results that come from my hands. Showing what I made and make my friends try out something that I made gives me a lot of energy!",
			),
		).toBeDefined();
	});

	it("lists the loadout in order", () => {
		renderAboutMe();

		const loadout = screen.getByRole("list", { name: "Loadout" });
		const cards = within(loadout)
			.getAllByRole("listitem")
			.map((card) => card.textContent);

		expect(cards).toEqual([
			"Day jobFullstack web",
			"Night jobGame development",
			"GraphicsLearning shaders",
			"LanguageTypeScript · PHP · GDScript",
			"FrameworkNext.js · Laravel · Symfony",
			"EngineGodot",
		]);
	});

	it.each([
		["GitHub", "https://github.com/BjornSteenbeek"],
		["LinkedIn", "https://www.linkedin.com/in/bj%C3%B6rn-steenbeek/"],
	])("links to %s in a new tab", (name, href) => {
		renderAboutMe();

		const link = screen.getByRole("link", { name });

		expect(link.getAttribute("href")).toBe(href);
		expect(link.getAttribute("target")).toBe("_blank");
		expect(link.getAttribute("rel")).toBe("noopener noreferrer");
	});

	it("has no email link", () => {
		renderAboutMe();

		expect(screen.queryByRole("link", { name: /email/i })).toBeNull();
		expect(screen.getAllByRole("link")).toHaveLength(2);
	});

	it("shows what Björn is currently working on", () => {
		renderAboutMe();

		const currently = screen.getByRole("complementary", { name: "Currently" });

		expect(within(currently).getByText("Working on")).toBeDefined();
		expect(
			within(currently).getByText("A space horror game in 3D"),
		).toBeDefined();
		expect(
			within(currently).getByText(
				"Made in Godot. Progress shows up in the devlog.",
			),
		).toBeDefined();
	});

	it("shows the commit total and the average per day", () => {
		renderAboutMe();

		expect(commitNumbers()).toEqual(["1,234total", "0.5per day on average"]);
	});

	it("shows a dash for both commit numbers when the stats are missing", () => {
		renderAboutMe(null);

		expect(commitNumbers()).toEqual(["—total", "—per day on average"]);
		expect(screen.getByRole("list", { name: "Loadout" })).toBeDefined();
	});
});
