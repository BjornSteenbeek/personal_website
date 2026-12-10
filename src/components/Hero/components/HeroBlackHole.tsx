"use client";

import { Box, useSlotRecipe } from "@chakra-ui/react";
import type { RefObject } from "react";
import { BlackHole } from "@/components/Hero/components/BlackHole/BlackHole";
import { heroRecipe } from "@/theme/recipes/hero";

type HeroBlackHoleProps = {
	anchorRef: RefObject<HTMLDivElement | null>;
	isPaused: boolean;
};

export function HeroBlackHole({ anchorRef, isPaused }: HeroBlackHoleProps) {
	const styles = useSlotRecipe({ recipe: heroRecipe })();

	return (
		<Box
			ref={anchorRef}
			data-testid="hero-black-hole"
			position="absolute"
			left={{ base: "50%", md: "78%" }}
			top={{ base: "50%", md: "52%" }}
			css={styles.blackHole}
		>
			<Box
				data-testid="hero-glow"
				aria-hidden="true"
				position="absolute"
				transform="translate(-50%, -50%)"
				css={styles.glow}
			/>
			<Box position="absolute" transform="translate(-50%, -50%)">
				<BlackHole isPaused={isPaused} />
			</Box>
		</Box>
	);
}
