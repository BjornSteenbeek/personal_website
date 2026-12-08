import { defineRecipe } from "@chakra-ui/react";

export const blackHoleMarkRecipe = defineRecipe({
	className: "black-hole-mark",
	base: {
		flexShrink: 0,
	},
	variants: {
		size: {
			sm: { boxSize: "24px" },
			md: { boxSize: "28px" },
		},
	},
	defaultVariants: {
		size: "md",
	},
});
