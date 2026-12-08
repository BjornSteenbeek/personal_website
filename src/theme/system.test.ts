import { describe, expect, it } from "vitest";
import { spaceKeptFreeForStickyHeader, system } from "@/theme/system";

describe("Event Horizon global styles", () => {
	it("keeps the top of a linked section clear of the sticky header", () => {
		expect(system._config.globalCss?.html).toMatchObject({
			scrollPaddingTop: spaceKeptFreeForStickyHeader,
		});
	});
});
