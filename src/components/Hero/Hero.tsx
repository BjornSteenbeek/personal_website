"use client";

import {
	Box,
	Heading,
	Stack,
	Text,
	useSlotRecipe,
	VStack,
} from "@chakra-ui/react";
import { useRef } from "react";
import { ArrowRightIcon } from "@/components/Hero/components/ArrowRightIcon";
import { AsteroidField } from "@/components/Hero/components/AsteroidField/AsteroidField";
import { HeroBlackHole } from "@/components/Hero/components/HeroBlackHole";
import { HeroLink } from "@/components/Hero/components/HeroLink";
import { Starfield } from "@/components/Hero/components/Starfield";
import { heroIntroduction } from "@/components/Hero/helpers/heroIntroduction";
import { heroRecipe } from "@/theme/recipes/hero";

export function Hero() {
	const styles = useSlotRecipe({ recipe: heroRecipe })();
	const holeAnchorRef = useRef<HTMLDivElement>(null);

	return (
		<Box
			as="section"
			aria-labelledby="hero-title"
			position="relative"
			display="flex"
			alignItems="center"
			minHeight="100svh"
			overflow="hidden"
			css={styles.root}
		>
			<Starfield />
			<HeroBlackHole anchorRef={holeAnchorRef} />
			<AsteroidField holeAnchorRef={holeAnchorRef} />
			<VStack
				position="relative"
				pointerEvents="none"
				alignItems="flex-start"
				gap="22px"
				maxWidth="600px"
				paddingY="14"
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
		</Box>
	);
}
