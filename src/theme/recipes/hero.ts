import { defineSlotRecipe } from "@chakra-ui/react";

export const heroRecipe = defineSlotRecipe({
	className: "hero",
	slots: [
		"root",
		"star",
		"blackHole",
		"glow",
		"eyebrow",
		"title",
		"introduction",
	],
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
		glow: {
			boxSize: "720px",
			borderRadius: "full",
			background:
				"radial-gradient(closest-side, rgba(201, 40, 10, 0.16), rgba(142, 27, 6, 0.06) 55%, transparent)",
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
