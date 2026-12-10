export type DevlogPost = {
	number: number;
	slug: string;
	title: string;
	publishedOn: Date;
	excerpt: string;
	tags: string[];
	coverImageUrl: string | null;
	readingMinutes: number;
};

export type LatestDevlogPosts =
	| { status: "loaded"; posts: DevlogPost[] }
	| { status: "unavailable" };
