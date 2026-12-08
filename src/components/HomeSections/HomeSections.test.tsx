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
			"work",
			"devlog",
			"timeline",
			"about",
		]);
	});

	it.each([
		["work", "Selected work"],
		["devlog", "Notes from the build"],
		["timeline", "The road so far"],
		["about", "Hi, I'm Björn Steenbeek"],
	])("titles the %s section %s", (id, title) => {
		renderHomeSections();

		const section = screen.getByRole("region", { name: title });

		expect(section.id).toBe(id);
		expect(within(section).getByText("Content coming soon")).toBeDefined();
	});
});
