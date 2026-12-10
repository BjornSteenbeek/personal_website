import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { TimelineSection } from "@/components/HomeSections/components/TimelineSection/TimelineSection";

function renderTimelineSection() {
	render(
		<ChakraProvider>
			<TimelineSection
				id="timeline"
				eyebrow="Timeline"
				title="The road so far"
				introduction="From the first line of code to fullstack by day and game dev by night."
			/>
		</ChakraProvider>,
	);
	return screen.getByRole("region", { name: "The road so far" });
}

afterEach(cleanup);

describe("TimelineSection", () => {
	it("shows the eyebrow, title and introduction beside the milestones", () => {
		const section = renderTimelineSection();

		expect(within(section).getByText("Timeline")).toBeDefined();
		expect(
			within(section).getByText(
				"From the first line of code to fullstack by day and game dev by night.",
			),
		).toBeDefined();
		expect(
			within(section).getByRole("list", { name: "Milestones" }),
		).toBeDefined();
	});

	it("shows a legend with the Work, Game dev and Education tags", () => {
		renderTimelineSection();

		const legend = screen.getByRole("list", { name: "Tags" });
		const tags = within(legend)
			.getAllByRole("listitem")
			.map((tag) => tag.textContent);

		expect(tags).toEqual(["Work", "Game dev", "Education"]);
	});

	it("links to the full timeline on LinkedIn in a new tab", () => {
		renderTimelineSection();

		const link = screen.getByRole("link", {
			name: "Full timeline on LinkedIn (opens in a new tab)",
		});

		expect(link.getAttribute("href")).toBe(
			"https://www.linkedin.com/in/bj%C3%B6rn-steenbeek/",
		);
		expect(link.getAttribute("target")).toBe("_blank");
		expect(link.getAttribute("rel")).toBe("noopener noreferrer");
	});
});
