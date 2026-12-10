"use client";

import { Box, Text, useSlotRecipe } from "@chakra-ui/react";
import { DevlogCard } from "@/components/HomeSections/components/DevlogPosts/components/DevlogCard";
import type { LatestDevlogPosts } from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPost";
import { devlogPostsRecipe } from "@/theme/recipes/devlogPosts";

type DevlogPostListProps = {
	latestPosts: LatestDevlogPosts;
};

export function DevlogPostList({ latestPosts }: DevlogPostListProps) {
	const styles = useSlotRecipe({ recipe: devlogPostsRecipe })();

	if (latestPosts.status === "unavailable") {
		return (
			<Text css={styles.message}>
				Devlogs could not be loaded, try again later.
			</Text>
		);
	}

	if (latestPosts.posts.length === 0) {
		return <Text css={styles.message}>First post coming soon.</Text>;
	}

	return (
		<Box as="ul" css={styles.list}>
			{latestPosts.posts.map((post, index) => (
				<li key={post.slug}>
					<DevlogCard post={post} isNewest={index === 0} />
				</li>
			))}
		</Box>
	);
}
