import type { MetadataRoute } from "next";
import { siteUrl } from "@/helpers/site";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: siteUrl,
			changeFrequency: "weekly",
			priority: 1,
		},
	];
}
