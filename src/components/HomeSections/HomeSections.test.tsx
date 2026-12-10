import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { HomeSections } from "@/components/HomeSections/HomeSections";

vi.mock("@/components/HomeSections/components/DevlogPosts/DevlogPosts", () => ({
	DevlogPosts: () => <p>Latest devlog posts</p>,
}));

vi.mock(
	"@/components/HomeSections/components/AboutMe/AboutMeWithCommitStats",
	() => ({
		AboutMeWithCommitStats: () => <p>About me with commit stats</p>,
	}),
);

function renderHomeSections() {
	render(
		<ChakraProvider>
			<HomeSections />
		</ChakraProvider>,
	);
	return screen.getAllByRole("region");
}

afterEach(cleanup);

describe("HomeSections", () => {
	it("renders a section for every header link, in the same order", () => {
		const homeSections = renderHomeSections();

		expect(homeSections.map((section) => section.id)).toEqual([
			"devlog",
			"timeline",
			"about",
		]);
	});

	it.each([
		["devlog", "Notes from the build"],
		["timeline", "The road so far"],
		["about", "Hi, I'm Björn Steenbeek"],
	])("titles the %s section %s", (id, title) => {
		renderHomeSections();

		expect(screen.getByRole("region", { name: title }).id).toBe(id);
	});

	it("shows the latest devlog posts in the devlog section", () => {
		renderHomeSections();

		const devlogSection = screen.getByRole("region", {
			name: "Notes from the build",
		});

		expect(
			within(devlogSection).getByText("Latest devlog posts"),
		).toBeDefined();
		expect(within(devlogSection).queryByText("Content coming soon")).toBeNull();
	});

	it("shows the milestones instead of a placeholder in the timeline section", () => {
		renderHomeSections();

		const section = screen.getByRole("region", { name: "The road so far" });

		expect(within(section).queryByText("Content coming soon")).toBeNull();
		expect(
			within(section).getByRole("list", { name: "Milestones" }),
		).toBeDefined();
	});

	it("shows the about me content instead of a placeholder", () => {
		renderHomeSections();

		const section = screen.getByRole("region", {
			name: "Hi, I'm Björn Steenbeek",
		});

		expect(
			within(section).getByText("About me with commit stats"),
		).toBeDefined();
		expect(within(section).queryByText("Content coming soon")).toBeNull();
	});
});
