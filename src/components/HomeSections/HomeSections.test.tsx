import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { HomeSections } from "@/components/HomeSections/HomeSections";

vi.mock("@/components/HomeSections/components/DevlogPosts/DevlogPosts", () => ({
	DevlogPosts: () => <p>Latest devlog posts</p>,
}));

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

	it.each(["The road so far", "Hi, I'm Björn Steenbeek"])(
		"keeps the placeholder in the %s section",
		(title) => {
			renderHomeSections();

			const section = screen.getByRole("region", { name: title });

			expect(within(section).getByText("Content coming soon")).toBeDefined();
		},
	);
});
