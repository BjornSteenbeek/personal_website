import { defineRecipe } from "@chakra-ui/react";

export const asteroidFieldRecipe = defineRecipe({
	className: "asteroid-field",
	base: {
		imageRendering: "pixelated",
		touchAction: "manipulation",
		cursor: "crosshair",
	},
});
