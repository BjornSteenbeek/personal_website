import { Box, chakra, useSlotRecipe } from "@chakra-ui/react";
import Image from "next/image";
import { portraitRecipe } from "@/theme/recipes/portrait";
import { portraitCornerRecipe } from "@/theme/recipes/portraitCorner";

const PortraitCorner = chakra("div", portraitCornerRecipe);

const cornerPlacements = [
	"topLeft",
	"topRight",
	"bottomLeft",
	"bottomRight",
] as const;

export function Portrait() {
	const styles = useSlotRecipe({ recipe: portraitRecipe })();

	return (
		<Box
			position="relative"
			flex="0 1 300px"
			width="300px"
			maxWidth="100%"
			css={styles.root}
		>
			<Box asChild css={styles.image}>
				<Image
					src="/images/portrait.png"
					alt="Portrait of Björn Steenbeek"
					fill
					sizes="300px"
				/>
			</Box>
			{cornerPlacements.map((placement) => (
				<PortraitCorner key={placement} placement={placement} aria-hidden />
			))}
		</Box>
	);
}
