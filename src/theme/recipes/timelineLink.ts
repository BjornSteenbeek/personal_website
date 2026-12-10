import { defineRecipe } from "@chakra-ui/react";

export const timelineLinkRecipe = defineRecipe({
	className: "timeline-link",
	base: {
		display: "inline-flex",
		alignItems: "center",
		gap: "2",
		height: "44px",
		fontFamily: "heading",
		fontWeight: "600",
		fontSize: "15px",
		color: "action.primary",
		textDecoration: "none",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_hover: { color: "action.primary-hover" },
	},
});
