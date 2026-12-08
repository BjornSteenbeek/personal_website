"use client";

import { Box, useSlotRecipe } from "@chakra-ui/react";
import { createStarfield } from "@/components/Hero/helpers/starfield";
import { heroRecipe } from "@/theme/recipes/hero";

const stars = createStarfield(130);

export function Starfield() {
	const styles = useSlotRecipe({ recipe: heroRecipe })();

	return (
		<Box
			data-testid="starfield"
			aria-hidden="true"
			position="absolute"
			inset="0"
		>
			{stars.map((star) => (
				<Box
					key={`${star.left}-${star.top}`}
					position="absolute"
					left={star.left}
					top={star.top}
					boxSize={star.size}
					opacity={star.opacity}
					css={styles.star}
				/>
			))}
		</Box>
	);
}
