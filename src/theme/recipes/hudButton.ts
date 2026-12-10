import { defineRecipe } from "@chakra-ui/react";

export const hudButtonRecipe = defineRecipe({
	className: "hud-button",
	base: {
		display: "inline-flex",
		alignItems: "center",
		gap: "2",
		height: "11",
		paddingX: "3.5",
		borderRadius: "md",
		borderWidth: "1px",
		borderColor: "void.700",
		bg: "void.950/70",
		color: "text.secondary",
		fontFamily: "mono",
		fontSize: "12px",
		letterSpacing: "0.12em",
		textTransform: "uppercase",
		cursor: "pointer",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_hover: {
			borderColor: "void.600",
			color: "text.primary",
		},
	},
});
