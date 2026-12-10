import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChakraProvider } from "@/components/ChakraProvider";
import { TimelinePanel } from "@/components/HomeSections/components/TimelineSection/components/TimelinePanel";
import { milestoneMarker } from "@/components/HomeSections/components/TimelineSection/helpers/milestoneMarker";
import { milestones } from "@/components/HomeSections/components/TimelineSection/helpers/milestones";

function renderMilestoneItems() {
	render(
		<ChakraProvider>
			<TimelinePanel />
		</ChakraProvider>,
	);
	return within(screen.getByRole("list", { name: "Milestones" })).getAllByRole(
		"listitem",
	);
}

afterEach(cleanup);

describe("TimelinePanel", () => {
	it("lists the milestones newest first", () => {
		const titles = renderMilestoneItems().map(
			(item) => within(item).getByRole("heading", { level: 3 }).textContent,
		);

		expect(titles).toEqual([
			"Building Space Horror Game 3D",
			"Fullstack developer at Enrise",
			"Bachelor's degree HBO-ICT",
			"Minor in game development",
			"Seven internships",
		]);
	});

	it.each([
		[
			0,
			"NOW",
			"A space horror game in 3D. Follow along in the devlog.",
			"Game dev",
		],
		[
			1,
			"NOW",
			"Building web applications with TypeScript and PHP.",
			"Work",
		],
		[2, "2023", "Graduated in HBO-ICT at Windesheim.", "Education"],
		[3, "2022", "Made a game together with other students.", "Education"],
		[
			4,
			"2017–2023",
			"Explored many different workplaces, and learned Unity by making small games such as Pong and Frogger and building game systems.",
			"Work",
		],
	])("shows milestone %i with period %s, its text and tag %s", (index, period, text, tag) => {
		const item = within(renderMilestoneItems()[index]);

		expect(item.getByText(period)).toBeDefined();
		expect(item.getByText(text)).toBeDefined();
		expect(item.getByText(tag)).toBeDefined();
	});

	it("connects the dots with a line that stops at the last milestone", () => {
		const items = renderMilestoneItems();
		const lastItem = within(items[items.length - 1]);

		expect(screen.getAllByTestId("timeline-dot")).toHaveLength(5);
		expect(screen.getAllByTestId("timeline-line")).toHaveLength(4);
		expect(lastItem.queryByTestId("timeline-line")).toBeNull();
	});

	it("highlights the game, marks Enrise as ongoing and the rest as past", () => {
		expect(milestones.map(milestoneMarker)).toEqual([
			"highlighted",
			"ongoing",
			"past",
			"past",
			"past",
		]);
	});
});
