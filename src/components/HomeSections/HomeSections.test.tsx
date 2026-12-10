import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { HomeSections } from "@/components/HomeSections/HomeSections";

function renderHomeSections() {
	render(
		<ChakraProvider>
			<HomeSections commitStats={null} />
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
	])("titles the %s section %s and shows its placeholder", (id, title) => {
		renderHomeSections();

		const section = screen.getByRole("region", { name: title });

		expect(section.id).toBe(id);
		expect(within(section).getByText("Content coming soon")).toBeDefined();
	});

	it("shows the about me content instead of a placeholder", () => {
		renderHomeSections();

		const section = screen.getByRole("region", {
			name: "Hi, I'm Björn Steenbeek",
		});

		expect(section.id).toBe("about");
		expect(within(section).getByText("About me")).toBeDefined();
		expect(within(section).queryByText("Content coming soon")).toBeNull();
	});
});
