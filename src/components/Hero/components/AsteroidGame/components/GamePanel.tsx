"use client";

import { type StackProps, useRecipe, VStack } from "@chakra-ui/react";
import { gamePanelRecipe } from "@/theme/recipes/gamePanel";

type GamePanelProps = StackProps & {
	variant: "hud" | "board" | "alert";
};

export function GamePanel({ variant, ...stackProps }: GamePanelProps) {
	const panel = useRecipe({ recipe: gamePanelRecipe })({ variant });

	return (
		<VStack
			position="absolute"
			left="0"
			alignItems="stretch"
			css={panel}
			{...stackProps}
		/>
	);
}
