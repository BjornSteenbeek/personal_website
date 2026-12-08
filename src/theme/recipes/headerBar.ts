import { defineRecipe } from "@chakra-ui/react";

export const headerBarRecipe = defineRecipe({
	className: "header-bar",
	base: {
		padding: "3",
		borderRadius: "lg",
		borderWidth: "1px",
		borderColor: "border.header",
		bg: "bg.header/88",
		boxShadow: "header",
		backdropFilter: "blur(8px)",
	},
});
