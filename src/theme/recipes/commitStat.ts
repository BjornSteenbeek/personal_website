import { defineSlotRecipe } from "@chakra-ui/react";

export const commitStatRecipe = defineSlotRecipe({
	className: "commit-stat",
	slots: ["root", "value", "caption"],
	base: {
		root: {
			padding: "14px",
			borderRadius: "md",
			borderWidth: "1px",
			borderColor: "border.subtle",
			bg: "bg.deep",
		},
		value: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "28px",
			lineHeight: "32px",
			fontVariantNumeric: "tabular-nums",
			color: "text.primary",
		},
		caption: {
			fontSize: "13px",
			lineHeight: "20px",
			color: "text.muted",
		},
	},
	variants: {
		isHighlighted: {
			true: {
				value: { color: "action.primary" },
			},
		},
	},
});
