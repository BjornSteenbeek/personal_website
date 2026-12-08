"use client";

import { Box, Heading, Text, useSlotRecipe, VStack } from "@chakra-ui/react";
import type { SectionIntroduction } from "@/components/HomeSections/helpers/sectionIntroductions";
import { homeSectionRecipe } from "@/theme/recipes/homeSection";

type HomeSectionProps = SectionIntroduction & {
	id: string;
};

export function HomeSection({
	id,
	eyebrow,
	title,
	introduction,
}: HomeSectionProps) {
	const styles = useSlotRecipe({ recipe: homeSectionRecipe })();
	const titleId = `${id}-title`;

	return (
		<Box as="section" id={id} aria-labelledby={titleId} css={styles.root}>
			<VStack maxWidth="1280px" marginX="auto" alignItems="stretch" gap="10">
				<VStack alignItems="flex-start" gap="3" maxWidth="620px">
					<Text css={styles.eyebrow}>{eyebrow}</Text>
					<Heading as="h2" id={titleId} css={styles.title}>
						{title}
					</Heading>
					{introduction && (
						<Text css={styles.introduction}>{introduction}</Text>
					)}
				</VStack>
				<Box css={styles.placeholder}>Content coming soon</Box>
			</VStack>
		</Box>
	);
}
