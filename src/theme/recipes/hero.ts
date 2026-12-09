import { defineSlotRecipe } from "@chakra-ui/react";

export const heroRecipe = defineSlotRecipe({
	className: "hero",
	slots: ["root", "star", "blackHole", "eyebrow", "title", "introduction"],
	base: {
		root: {
			paddingX: "page-gutter",
		},
		star: {
			bg: "text.primary",
		},
		blackHole: {
			opacity: { base: "0.4", md: "1" },
		},
		eyebrow: {
			textStyle: "label",
			color: "action.primary",
		},
		title: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "clamp(36px, 4.4vw, 58px)",
			lineHeight: "1.05",
			letterSpacing: "-0.02em",
			color: "text.primary",
		},
		introduction: {
			textStyle: "body-large",
			color: "text.secondary",
		},
	},
});
