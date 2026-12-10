import { defineSlotRecipe } from "@chakra-ui/react";

export const loadoutCardRecipe = defineSlotRecipe({
	className: "loadout-card",
	slots: ["root", "label", "value"],
	base: {
		root: {
			padding: "4",
			borderRadius: "md",
			borderWidth: "1px",
			borderColor: "border.strong",
			bg: "bg.surface",
		},
		label: {
			fontFamily: "mono",
			fontSize: "11px",
			lineHeight: "16px",
			letterSpacing: "0.12em",
			textTransform: "uppercase",
			color: "text.muted",
		},
		value: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "16px",
			lineHeight: "22px",
			color: "text.primary",
		},
	},
	variants: {
		isHighlighted: {
			true: {
				root: { borderColor: "action.primary" },
				label: { color: "action.primary" },
			},
		},
	},
});
