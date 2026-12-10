"use client";

import {
	Box,
	Heading,
	Stack,
	Text,
	useSlotRecipe,
	VStack,
} from "@chakra-ui/react";
import type { ReactNode } from "react";
import {
	type HomeSectionLayout,
	homeSectionLayouts,
} from "@/components/HomeSections/helpers/homeSectionLayouts";
import type { SectionIntroduction } from "@/components/HomeSections/helpers/sectionIntroductions";
import { homeSectionRecipe } from "@/theme/recipes/homeSection";

export type HomeSectionProps = SectionIntroduction & {
	id: string;
	children?: ReactNode;
};

type HomeSectionWithContentProps = HomeSectionProps & {
	layout?: HomeSectionLayout;
	introductionExtras?: ReactNode;
};

export function HomeSection({
	id,
	eyebrow,
	title,
	introduction,
	layout = "stacked",
	introductionExtras,
	children,
}: HomeSectionWithContentProps) {
	const styles = useSlotRecipe({ recipe: homeSectionRecipe })();
	const layoutProps = homeSectionLayouts[layout];
	const titleId = `${id}-title`;

	return (
		<Box as="section" id={id} aria-labelledby={titleId} css={styles.root}>
			<Stack {...layoutProps.body}>
				<VStack alignItems="flex-start" gap="3" {...layoutProps.heading}>
					<Text css={styles.eyebrow}>{eyebrow}</Text>
					<Heading as="h2" id={titleId} css={styles.title}>
						{title}
					</Heading>
					{introduction && (
						<Text css={styles.introduction}>{introduction}</Text>
					)}
					{introductionExtras}
				</VStack>
				<Box {...layoutProps.content}>
					{children ?? <Box css={styles.placeholder}>Content coming soon</Box>}
				</Box>
			</Stack>
		</Box>
	);
}
