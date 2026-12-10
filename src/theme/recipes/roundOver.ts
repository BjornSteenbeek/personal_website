import { defineSlotRecipe } from "@chakra-ui/react";

export const roundOverRecipe = defineSlotRecipe({
	className: "round-over",
	slots: ["root", "title", "score", "verdict", "actions"],
	base: {
		root: {
			padding: "7",
			borderRadius: "lg",
			borderWidth: "1px",
			borderColor: "flare.800",
			bg: "void.900/94",
			boxShadow: "roundOver",
		},
		title: {
			textStyle: "label",
			color: "flare.300",
		},
		score: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "56px",
			lineHeight: "1",
			fontVariantNumeric: "tabular-nums",
			color: "text.primary",
		},
		verdict: {
			fontSize: "15px",
			lineHeight: "24px",
			color: "text.secondary",
		},
		actions: {
			paddingTop: "3.5",
			borderTopWidth: "1px",
			borderColor: "void.800",
		},
	},
});
