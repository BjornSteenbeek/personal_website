import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { HomeSections } from "@/components/HomeSections/HomeSections";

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

		const section = screen.getByRole("region", { name: title });

		expect(section.id).toBe(id);
	});

	it.each(["Notes from the build", "Hi, I'm Björn Steenbeek"])(
		"shows a placeholder in the %s section",
		(title) => {
			renderHomeSections();

			const section = screen.getByRole("region", { name: title });

			expect(within(section).getByText("Content coming soon")).toBeDefined();
		},
	);

	it("shows the milestones instead of a placeholder in the timeline section", () => {
		renderHomeSections();

		const section = screen.getByRole("region", { name: "The road so far" });

		expect(within(section).queryByText("Content coming soon")).toBeNull();
		expect(
			within(section).getByRole("list", { name: "Milestones" }),
		).toBeDefined();
	});
});
