import { describe, expect, it } from "vitest";
import { heroIntroduction } from "@/components/Hero/helpers/heroIntroduction";

describe("heroIntroduction", () => {
	it("describes the game without a name while it has none", () => {
		expect(heroIntroduction(null)).toBe(
			"Hi, I'm Björn. I build web apps at Enrise, and at night I'm making a space horror game in 3D. Scroll for the devlog, the road so far and a bit about me.",
		);
	});

	it("puts the game name before the description once it has one", () => {
		expect(heroIntroduction("Event Horizon")).toContain(
			"at night I'm making Event Horizon, a space horror game in 3D.",
		);
	});
});
