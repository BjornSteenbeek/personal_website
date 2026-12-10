"use client";

import {
	Heading,
	Stack,
	Text,
	useRecipe,
	useSlotRecipe,
	VStack,
} from "@chakra-ui/react";
import { HeroLink } from "@/components/Hero/components/HeroLink";
import { heroIntroduction } from "@/components/Hero/helpers/heroIntroduction";
import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon/ArrowRightIcon";
import { heroRecipe } from "@/theme/recipes/hero";
import { heroTextRecipe } from "@/theme/recipes/heroText";

type HeroTextProps = {
	isAway: boolean;
};

export function HeroText({ isAway }: HeroTextProps) {
	const styles = useSlotRecipe({ recipe: heroRecipe })();
	const placement = useRecipe({ recipe: heroTextRecipe })({
		placement: isAway ? "away" : "shown",
	});

	return (
		<VStack
			position="relative"
			flex="1"
			justifyContent="center"
			pointerEvents="none"
			alignItems="flex-start"
			gap="22px"
			maxWidth="600px"
			paddingY="14"
			data-testid="hero-text"
			aria-hidden={isAway}
			inert={isAway}
			css={placement}
		>
			<Text css={styles.eyebrow}>
				Fullstack developer by day · Game developer at night
			</Text>
			<Heading as="h1" id="hero-title" css={styles.title}>
				I build games that pull you in.
			</Heading>
			<Text maxWidth="520px" css={styles.introduction}>
				{heroIntroduction()}
			</Text>
			<Stack
				direction={{ base: "column", sm: "row" }}
				alignSelf={{ base: "stretch", sm: "flex-start" }}
				gap="3"
				paddingTop="2"
				pointerEvents="auto"
			>
				<HeroLink href="#devlog" variant="primary">
					Read the devlog
					<ArrowRightIcon />
				</HeroLink>
				<HeroLink href="#about" variant="secondary">
					About me
				</HeroLink>
			</Stack>
		</VStack>
	);
}
