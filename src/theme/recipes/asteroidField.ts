import { defineRecipe } from "@chakra-ui/react";

export const asteroidFieldRecipe = defineRecipe({
	className: "asteroid-field",
	base: {
		imageRendering: "pixelated",
		touchAction: "manipulation",
	},
	variants: {
		aim: {
			space: { cursor: "crosshair" },
			target: { cursor: "pointer" },
			paused: { cursor: "default" },
		},
	},
	defaultVariants: {
		aim: "space",
	},
});
