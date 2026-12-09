import type { Metadata } from "next";

export const siteUrl = "https://bjornsteenbeek.com";

export const siteName = "Björn Steenbeek";

const siteDescription =
	"Björn Steenbeek builds web apps by day and a space horror game by night. Read the devlog, follow the road so far and get to know him.";

export const siteMetadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: siteName,
		template: `%s · ${siteName}`,
	},
	description: siteDescription,
	authors: [{ name: siteName, url: siteUrl }],
	creator: siteName,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		type: "website",
		url: "/",
		siteName,
		title: siteName,
		description: siteDescription,
		locale: "en_US",
	},
	twitter: {
		card: "summary",
		title: siteName,
		description: siteDescription,
	},
};
