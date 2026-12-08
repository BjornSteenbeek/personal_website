import { defineRecipe } from "@chakra-ui/react";

export const siteFooterRecipe = defineRecipe({
	className: "site-footer",
	base: {
		paddingY: "9",
		paddingX: "page-gutter",
		borderTopWidth: "1px",
		borderTopColor: "border.faint",
		fontSize: "14px",
		color: "text.muted",
	},
});
