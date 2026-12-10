import { defineRecipe } from "@chakra-ui/react";

export const profileLinkRecipe = defineRecipe({
	className: "profile-link",
	base: {
		display: "inline-flex",
		alignItems: "center",
		height: "12",
		paddingX: "22px",
		borderRadius: "md",
		borderWidth: "1px",
		borderColor: "void.600",
		color: "text.primary",
		fontFamily: "heading",
		fontWeight: "600",
		fontSize: "16px",
		textDecoration: "none",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_hover: { borderColor: "void.400" },
	},
});
