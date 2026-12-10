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
});
