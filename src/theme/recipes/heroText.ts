import { defineRecipe } from "@chakra-ui/react";

export const heroTextRecipe = defineRecipe({
	className: "hero-text",
	base: {
		transition:
			"transform 0.55s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.4s ease",
		_motionReduce: {
			transition: "none",
		},
	},
	variants: {
		placement: {
			shown: {
				transform: "translateX(0)",
				opacity: "1",
			},
			away: {
				transform: "translateX(-115%)",
				opacity: "0",
			},
		},
	},
	defaultVariants: {
		placement: "shown",
	},
});
