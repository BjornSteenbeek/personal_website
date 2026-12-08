import { defineRecipe } from "@chakra-ui/react";

export const iconButtonRecipe = defineRecipe({
	className: "icon-button",
	base: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		width: "12",
		height: "12",
		borderRadius: "md",
		borderWidth: "1px",
		borderColor: "void.600",
		bg: "transparent",
		color: "text.primary",
		cursor: "pointer",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
	},
});
