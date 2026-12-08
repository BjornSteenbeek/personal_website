"use client";

import { chakra } from "@chakra-ui/react";
import { blackHoleMarkRecipe } from "@/theme/recipes/blackHoleMark";

const BlackHoleMarkSvg = chakra("svg", blackHoleMarkRecipe);

type BlackHoleMarkProps = {
	size?: "sm" | "md";
};

export function BlackHoleMark({ size }: BlackHoleMarkProps) {
	return (
		<BlackHoleMarkSvg
			size={size}
			viewBox="0 0 32 32"
			fill="none"
			aria-hidden="true"
		>
			<chakra.ellipse
				cx="16"
				cy="16"
				rx="15"
				ry="5"
				stroke="accent"
				strokeWidth="2"
			/>
			<chakra.circle
				cx="16"
				cy="16"
				r="7"
				fill="black"
				stroke="action.primary"
				strokeWidth="2"
			/>
		</BlackHoleMarkSvg>
	);
}
