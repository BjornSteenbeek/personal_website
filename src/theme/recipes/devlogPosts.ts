import { defineSlotRecipe } from "@chakra-ui/react";

export const devlogPostsRecipe = defineSlotRecipe({
	className: "devlog-posts",
	slots: ["list", "message"],
	base: {
		list: {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
			gap: "6",
			listStyle: "none",
		},
		message: {
			paddingY: "16",
			paddingX: "6",
			borderWidth: "1px",
			borderStyle: "dashed",
			borderColor: "border.strong",
			borderRadius: "lg",
			textAlign: "center",
			fontSize: "17px",
			lineHeight: "28px",
			color: "text.secondary",
		},
	},
});
