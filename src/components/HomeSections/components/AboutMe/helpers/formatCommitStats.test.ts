import { describe, expect, it } from "vitest";
import { formatCommitStats } from "@/components/HomeSections/components/AboutMe/helpers/formatCommitStats";

describe("formatCommitStats", () => {
	it("groups the thousands of the total", () => {
		expect(formatCommitStats({ total: 1234, averagePerDay: 2 }).total).toBe(
			"1,234",
		);
	});

	it.each([
		[2, "2.0"],
		[0.46, "0.5"],
		[0.02, "0.0"],
	])("rounds an average of %s per day to %s", (averagePerDay, formatted) => {
		expect(formatCommitStats({ total: 1, averagePerDay }).averagePerDay).toBe(
			formatted,
		);
	});

	it("shows a dash for both numbers when the stats are missing", () => {
		expect(formatCommitStats(null)).toEqual({
			total: "—",
			averagePerDay: "—",
		});
	});
});
