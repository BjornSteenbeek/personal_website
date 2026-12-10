import { describe, expect, it } from "vitest";
import { formatCount } from "@/components/Hero/components/AsteroidStatus/helpers/formatCount";

describe("formatCount", () => {
	it.each([
		[0, "000"],
		[7, "007"],
		[42, "042"],
		[999, "999"],
		[1234, "1234"],
	])("shows %i as %s", (count, shown) => {
		expect(formatCount(count)).toBe(shown);
	});
});
