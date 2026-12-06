import { describe, expect, it } from "vitest";
import { readDatabaseUrl } from "./readDatabaseUrl";

describe("readDatabaseUrl", () => {
	it("returns DATABASE_URL when it is set", () => {
		const databaseUrl = "postgres://user:password@postgres:5432/database";

		expect(readDatabaseUrl({ DATABASE_URL: databaseUrl })).toBe(databaseUrl);
	});

	it("throws when DATABASE_URL is not set", () => {
		expect(() => readDatabaseUrl({})).toThrow("DATABASE_URL is not set");
	});

	it("throws when DATABASE_URL is empty", () => {
		expect(() => readDatabaseUrl({ DATABASE_URL: "" })).toThrow(
			"DATABASE_URL is not set",
		);
	});
});
