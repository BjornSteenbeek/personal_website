import { describe, expect, it } from "vitest";
import {
	hashIpAddress,
	readIpHashSecret,
} from "@/helpers/leaderboard/hashIpAddress";

describe("hashIpAddress", () => {
	it("returns a 64-character hex hash without the IP address in it", () => {
		const hash = hashIpAddress("203.0.113.7", "secret");

		expect(hash).toMatch(/^[0-9a-f]{64}$/);
		expect(hash).not.toContain("203.0.113.7");
	});

	it("gives the same IP address the same hash", () => {
		expect(hashIpAddress("203.0.113.7", "secret")).toBe(
			hashIpAddress("203.0.113.7", "secret"),
		);
	});

	it("gives a different hash for another IP address or secret", () => {
		const hash = hashIpAddress("203.0.113.7", "secret");

		expect(hashIpAddress("203.0.113.8", "secret")).not.toBe(hash);
		expect(hashIpAddress("203.0.113.7", "other secret")).not.toBe(hash);
	});
});

describe("readIpHashSecret", () => {
	it("returns LEADERBOARD_IP_HASH_SECRET when it is set", () => {
		expect(readIpHashSecret({ LEADERBOARD_IP_HASH_SECRET: "secret" })).toBe(
			"secret",
		);
	});

	it.each([{}, { LEADERBOARD_IP_HASH_SECRET: "" }])(
		"throws when the secret is missing or empty",
		(environment) => {
			expect(() => readIpHashSecret(environment)).toThrow(
				"LEADERBOARD_IP_HASH_SECRET is not set",
			);
		},
	);
});
