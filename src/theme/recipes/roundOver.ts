import { defineSlotRecipe } from "@chakra-ui/react";

export const roundOverRecipe = defineSlotRecipe({
	className: "round-over",
	slots: ["title", "score", "verdict", "placement", "topTen", "actions"],
	base: {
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
		placement: {
			fontSize: "15px",
			lineHeight: "24px",
			color: "text.primary",
		},
		topTen: {
			fontWeight: "600",
			color: "solar.300",
		},
		actions: {
			paddingTop: "3.5",
			borderTopWidth: "1px",
			borderColor: "void.800",
		},
	},
});
