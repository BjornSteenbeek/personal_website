import { defineSlotRecipe } from "@chakra-ui/react";

export const homeSectionRecipe = defineSlotRecipe({
	className: "home-section",
	slots: ["root", "eyebrow", "title", "introduction", "placeholder"],
	base: {
		root: {
			paddingY: "28",
			paddingX: "page-gutter",
			borderTopWidth: "1px",
			borderTopColor: "border.faint",
		},
		eyebrow: {
			textStyle: "label",
			color: "accent",
		},
		title: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "clamp(32px, 3.4vw, 44px)",
			lineHeight: "1.1",
			letterSpacing: "-0.01em",
		},
		introduction: {
			fontSize: "17px",
			lineHeight: "28px",
			color: "text.secondary",
		},
		placeholder: {
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			minHeight: "480px",
			borderWidth: "1px",
			borderStyle: "dashed",
			borderColor: "border.strong",
			borderRadius: "lg",
			textStyle: "label",
			color: "text.muted",
		},
	},
});
