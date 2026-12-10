import { describe, expect, it } from "vitest";
import {
	devlogNumberLabel,
	devlogPostHref,
	readingTimeLabel,
} from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPostLabels";

describe("devlogPostLabels", () => {
	it.each([
		[3, "Devlog · #03"],
		[12, "Devlog · #12"],
	])("labels post %i as %s", (postNumber, label) => {
		expect(devlogNumberLabel(postNumber)).toBe(label);
	});

	it("writes the read time in minutes", () => {
		expect(readingTimeLabel(6)).toBe("6 min read");
	});

	it("links to the post page by slug", () => {
		expect(devlogPostHref("making-the-black-hole-pull")).toBe(
			"/devlog/making-the-black-hole-pull",
		);
	});
});
