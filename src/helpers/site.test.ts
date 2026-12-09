import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { siteMetadata, siteUrl } from "@/helpers/site";

describe("siteMetadata", () => {
	it("resolves relative URLs against the production domain", () => {
		expect(siteMetadata.metadataBase?.toString()).toBe(
			"https://bjornsteenbeek.com/",
		);
		expect(siteMetadata.alternates?.canonical).toBe("/");
	});

	it("titles pages with the site name", () => {
		expect(siteMetadata.title).toEqual({
			default: "Björn Steenbeek",
			template: "%s · Björn Steenbeek",
		});
	});

	it("shares the description with search engines and link previews", () => {
		expect(siteMetadata.description).not.toContain("Personal website of");
		expect(siteMetadata.openGraph?.description).toBe(siteMetadata.description);
	});

	it("links no Twitter account, so Next.js derives the card from Open Graph", () => {
		expect(siteMetadata.twitter).toBeUndefined();
	});

	it("describes the home page as a website for link previews", () => {
		expect(siteMetadata.openGraph).toMatchObject({
			type: "website",
			url: "/",
			siteName: "Björn Steenbeek",
			locale: "en_US",
		});
	});

	it("credits Björn as author and creator", () => {
		expect(siteMetadata.authors).toEqual([
			{ name: "Björn Steenbeek", url: siteUrl },
		]);
		expect(siteMetadata.creator).toBe("Björn Steenbeek");
	});
});

describe("robots", () => {
	it("allows every crawler and points to the sitemap", () => {
		expect(robots()).toEqual({
			rules: { userAgent: "*", allow: "/" },
			sitemap: "https://bjornsteenbeek.com/sitemap.xml",
		});
	});
});

describe("sitemap", () => {
	it("lists the home page", () => {
		expect(sitemap().map((entry) => entry.url)).toEqual([
			"https://bjornsteenbeek.com",
		]);
	});
});
