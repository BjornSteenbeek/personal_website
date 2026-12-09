"use client";

import { Box, useSlotRecipe } from "@chakra-ui/react";
import { BlackHole } from "@/components/ui/BlackHole/BlackHole";
import { heroRecipe } from "@/theme/recipes/hero";

export function HeroBlackHole() {
	const styles = useSlotRecipe({ recipe: heroRecipe })();

	return (
		<Box
			data-testid="hero-black-hole"
			position="absolute"
			left={{ base: "50%", md: "78%" }}
			top={{ base: "50%", md: "52%" }}
			transform="translate(-50%, -50%)"
			css={styles.blackHole}
		>
			<BlackHole />
		</Box>
	);
}
