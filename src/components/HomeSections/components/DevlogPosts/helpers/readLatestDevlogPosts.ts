import { desc } from "drizzle-orm";
import type { DevlogPost } from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPost";
import { getDatabase } from "@/database";
import { devlogPosts } from "@/database/schema";

export const latestDevlogPostCount = 3;

export async function readLatestDevlogPosts(): Promise<DevlogPost[]> {
	return getDatabase()
		.select({
			number: devlogPosts.number,
			slug: devlogPosts.slug,
			title: devlogPosts.title,
			publishedOn: devlogPosts.publishedOn,
			excerpt: devlogPosts.excerpt,
			tags: devlogPosts.tags,
			coverImageUrl: devlogPosts.coverImageUrl,
			readingMinutes: devlogPosts.readingMinutes,
		})
		.from(devlogPosts)
		.orderBy(desc(devlogPosts.publishedOn), desc(devlogPosts.number))
		.limit(latestDevlogPostCount);
}
