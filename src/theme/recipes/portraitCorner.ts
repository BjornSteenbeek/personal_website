import { defineRecipe } from "@chakra-ui/react";

const inset = "12px";

export const portraitCornerRecipe = defineRecipe({
	className: "portrait-corner",
	base: {
		position: "absolute",
		width: "18px",
		height: "18px",
		borderColor: "accent",
		borderStyle: "solid",
		borderWidth: "0",
	},
	variants: {
		placement: {
			topLeft: {
				top: inset,
				left: inset,
				borderTopWidth: "2px",
				borderLeftWidth: "2px",
			},
			topRight: {
				top: inset,
				right: inset,
				borderTopWidth: "2px",
				borderRightWidth: "2px",
			},
			bottomLeft: {
				bottom: inset,
				left: inset,
				borderBottomWidth: "2px",
				borderLeftWidth: "2px",
			},
			bottomRight: {
				bottom: inset,
				right: inset,
				borderBottomWidth: "2px",
				borderRightWidth: "2px",
			},
		},
	},
});
