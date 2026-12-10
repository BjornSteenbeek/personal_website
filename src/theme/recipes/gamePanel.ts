import { defineRecipe } from "@chakra-ui/react";

export const gamePanelRecipe = defineRecipe({
	className: "game-panel",
	base: {
		borderRadius: "lg",
		borderWidth: "1px",
	},
	variants: {
		variant: {
			hud: {
				width: "min(340px, 100%)",
				padding: "6",
				borderColor: "void.700",
				bg: "void.900/80",
				backdropFilter: "blur(6px)",
			},
			board: {
				width: "min(460px, 100%)",
				padding: "7",
				borderColor: "void.700",
				bg: "void.900/94",
			},
			alert: {
				width: "min(440px, 100%)",
				padding: "7",
				borderColor: "flare.800",
				bg: "void.900/94",
				boxShadow: "roundOver",
			},
		},
	},
	defaultVariants: {
		variant: "hud",
	},
});
