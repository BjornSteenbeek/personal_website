"use client";

import {
	Box,
	Heading,
	HStack,
	LinkBox,
	LinkOverlay,
	Span,
	Text,
	useRecipe,
	useSlotRecipe,
	VisuallyHidden,
	VStack,
} from "@chakra-ui/react";
import { DevlogCover } from "@/components/HomeSections/components/DevlogPosts/components/DevlogCover";
import type { DevlogPost } from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPost";
import {
	devlogNumberLabel,
	devlogPostHref,
	readingTimeLabel,
} from "@/components/HomeSections/components/DevlogPosts/helpers/devlogPostLabels";
import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon/ArrowRightIcon";
import { formatDate } from "@/helpers/formatDate";
import { devlogCardRecipe } from "@/theme/recipes/devlogCard";
import { devlogTagRecipe } from "@/theme/recipes/devlogTag";

type DevlogCardProps = {
	post: DevlogPost;
	isNewest: boolean;
};

export function DevlogCard({ post, isNewest }: DevlogCardProps) {
	const styles = useSlotRecipe({ recipe: devlogCardRecipe })({ isNewest });
	const tagStyles = useRecipe({ recipe: devlogTagRecipe })();

	return (
		<LinkBox as="article" css={styles.root}>
			<DevlogCover coverImageUrl={post.coverImageUrl} isNewest={isNewest} />
			<VStack alignItems="stretch" gap="4" css={styles.body}>
				<HStack justifyContent="space-between" gap="3">
					<HStack gap="2" css={styles.number}>
						{devlogNumberLabel(post.number)}
						{isNewest && <Span css={styles.newBadge}>New</Span>}
					</HStack>
					<Span asChild css={styles.date}>
						<time dateTime={post.publishedOn.toISOString().slice(0, 10)}>
							{formatDate(post.publishedOn)}
						</time>
					</Span>
				</HStack>
				<Heading as="h3" css={styles.title}>
					{post.title}
				</Heading>
				<Text css={styles.excerpt}>{post.excerpt}</Text>
				<Box css={styles.divider} />
				<HStack justifyContent="space-between" gap="3">
					<HStack as="ul" aria-label="Tags" gap="1.5" flexWrap="wrap">
						{post.tags.map((tag) => (
							<Box as="li" key={tag} css={tagStyles}>
								#{tag}
							</Box>
						))}
					</HStack>
					<Text css={styles.readingTime}>
						{readingTimeLabel(post.readingMinutes)}
					</Text>
				</HStack>
				<LinkOverlay href={devlogPostHref(post.slug)} css={styles.link}>
					Read post
					<VisuallyHidden>: {post.title}</VisuallyHidden>
					<ArrowRightIcon />
				</LinkOverlay>
			</VStack>
		</LinkBox>
	);
}
