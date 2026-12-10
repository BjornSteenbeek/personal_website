import { defineRecipe } from "@chakra-ui/react";

export const devlogTagRecipe = defineRecipe({
	className: "devlog-tag",
	base: {
		display: "inline-flex",
		alignItems: "center",
		height: "26px",
		paddingX: "2",
		borderWidth: "1px",
		borderColor: "border.strong",
		borderRadius: "sm",
		fontFamily: "mono",
		fontSize: "12px",
		color: "text.secondary",
	},
});
