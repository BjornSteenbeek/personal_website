import { describe, expect, it } from "vitest";
import { buildContentSecurityPolicy } from "./contentSecurityPolicy";

function directivesOf(policy: string): string[] {
	return policy.split("; ");
}

describe("buildContentSecurityPolicy", () => {
	it("only allows resources from the site itself in production", () => {
		const policy = buildContentSecurityPolicy(false);

		expect(directivesOf(policy)).toEqual([
			"default-src 'self'",
			"script-src 'self' 'unsafe-inline'",
			"style-src 'self' 'unsafe-inline'",
			"img-src 'self' blob: data:",
			"font-src 'self'",
			"connect-src 'self'",
			"object-src 'none'",
			"base-uri 'self'",
			"form-action 'self'",
			"frame-ancestors 'none'",
			"upgrade-insecure-requests",
		]);
	});

	it("allows eval for React debugging in development", () => {
		const policy = buildContentSecurityPolicy(true);

		expect(directivesOf(policy)).toContain(
			"script-src 'self' 'unsafe-inline' 'unsafe-eval'",
		);
	});

	it("keeps the plain http development host working in development", () => {
		const policy = buildContentSecurityPolicy(true);

		expect(policy).not.toContain("upgrade-insecure-requests");
	});
});
