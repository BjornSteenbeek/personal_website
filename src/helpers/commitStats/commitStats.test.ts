import { describe, expect, it } from "vitest";
import { calculateCommitStats } from "@/helpers/commitStats/commitStats";

const now = new Date("2026-12-09T00:00:00Z");

describe("calculateCommitStats", () => {
	it("adds up the commits of every source", () => {
		const stats = calculateCommitStats(
			[
				{ total: 30, countingSince: new Date("2026-12-01T00:00:00Z") },
				{ total: 10, countingSince: new Date("2026-12-05T00:00:00Z") },
			],
			now,
		);

		expect(stats.total).toBe(40);
	});

	it("averages over the days since the earliest source started counting", () => {
		const stats = calculateCommitStats(
			[
				{ total: 30, countingSince: new Date("2026-12-05T00:00:00Z") },
				{ total: 10, countingSince: new Date("2026-12-01T00:00:00Z") },
			],
			now,
		);

		expect(stats.averagePerDay).toBe(5);
	});

	it("counts a source younger than a day as one day old", () => {
		const stats = calculateCommitStats(
			[{ total: 3, countingSince: new Date("2026-12-08T20:00:00Z") }],
			now,
		);

		expect(stats.averagePerDay).toBe(3);
	});
});
