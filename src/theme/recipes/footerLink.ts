import { defineRecipe } from "@chakra-ui/react";

export const footerLinkRecipe = defineRecipe({
	className: "footer-link",
	base: {
		display: "inline-flex",
		alignItems: "center",
		gap: "2",
		height: "11",
		color: "text.secondary",
		textDecoration: "none",
		borderRadius: "sm",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_hover: { color: "text.primary" },
	},
});
