import { defineSlotRecipe } from "@chakra-ui/react";

export const aboutMeRecipe = defineSlotRecipe({
	className: "about-me",
	slots: ["lead", "body", "label"],
	base: {
		lead: {
			fontSize: "18px",
			lineHeight: "30px",
			color: "text.primary",
		},
		body: {
			textStyle: "body",
			color: "text.secondary",
		},
		label: {
			textStyle: "label",
			color: "text.muted",
		},
	},
});
