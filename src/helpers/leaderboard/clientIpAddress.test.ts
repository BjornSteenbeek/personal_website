import { describe, expect, it } from "vitest";
import { clientIpAddress } from "@/helpers/leaderboard/clientIpAddress";

describe("clientIpAddress", () => {
	it("uses the address the proxy added last to X-Forwarded-For", () => {
		const requestHeaders = new Headers({
			"x-forwarded-for": "10.0.0.1, 203.0.113.7",
		});

		expect(clientIpAddress(requestHeaders)).toBe("203.0.113.7");
	});

	it("falls back to X-Real-Ip", () => {
		const requestHeaders = new Headers({ "x-real-ip": "198.51.100.4" });

		expect(clientIpAddress(requestHeaders)).toBe("198.51.100.4");
	});

	it("returns unknown when no proxy header is present", () => {
		expect(clientIpAddress(new Headers())).toBe("unknown");
	});
});
