import { describe, expect, it } from "vitest";
import { calculateCommitStats } from "@/helpers/github/commitStats";

describe("calculateCommitStats", () => {
	it("divides the total by the days since the account was created", () => {
		const stats = calculateCommitStats(
			40,
			new Date("2026-12-01T00:00:00Z"),
			new Date("2026-12-09T00:00:00Z"),
		);

		expect(stats).toEqual({ total: 40, averagePerDay: 5 });
	});

	it("counts an account younger than a day as one day old", () => {
		const stats = calculateCommitStats(
			3,
			new Date("2026-12-09T08:00:00Z"),
			new Date("2026-12-09T12:00:00Z"),
		);

		expect(stats.averagePerDay).toBe(3);
	});
});
