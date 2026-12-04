// Placeholder test so the test suite is never empty.
// Remove this test (and formatDate if nothing uses it) once the first real test exists.
import { describe, expect, it } from "vitest";
import { formatDate } from "@/helpers/formatDate";

describe("formatDate", () => {
	it("writes the day, the full month name and the year", () => {
		expect(formatDate(new Date("2026-12-04T12:00:00Z"))).toBe(
			"4 December 2026",
		);
	});
});
