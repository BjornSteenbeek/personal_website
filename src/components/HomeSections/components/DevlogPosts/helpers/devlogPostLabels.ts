export function devlogNumberLabel(postNumber: number) {
	return `Devlog · #${String(postNumber).padStart(2, "0")}`;
}

export function readingTimeLabel(readingMinutes: number) {
	return `${readingMinutes} min read`;
}

export function devlogPostHref(slug: string) {
	return `/devlog/${slug}`;
}
