import { describe, expect, it } from "vitest";
import { nextSectionInView } from "@/components/SiteHeader/helpers/nextSectionInView";

function entersView(id: string) {
	return { target: { id }, isIntersecting: true };
}

function leavesView(id: string) {
	return { target: { id }, isIntersecting: false };
}

describe("nextSectionInView", () => {
	it("is the section that enters the view", () => {
		expect(nextSectionInView(null, [entersView("work")])).toBe("work");
	});

	it("moves on to the next section that enters the view", () => {
		expect(
			nextSectionInView("work", [leavesView("work"), entersView("devlog")]),
		).toBe("devlog");
	});

	it("is no section once the section in view leaves it", () => {
		expect(nextSectionInView("work", [leavesView("work")])).toBeNull();
	});

	it("stays on the section in view when another section leaves", () => {
		expect(nextSectionInView("devlog", [leavesView("work")])).toBe("devlog");
	});
});
