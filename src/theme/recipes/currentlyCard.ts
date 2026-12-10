import { defineSlotRecipe } from "@chakra-ui/react";

export const currentlyCardRecipe = defineSlotRecipe({
	className: "currently-card",
	slots: ["root", "heading", "pulse", "label", "workingOn", "project", "note"],
	base: {
		root: {
			padding: "7",
			borderRadius: "lg",
			borderWidth: "1px",
			borderColor: "border.ember",
			bg: "bg.surface",
		},
		heading: {
			textStyle: "label",
			color: "flare.300",
		},
		pulse: {
			width: "2",
			height: "2",
			borderRadius: "full",
			bg: "accent",
			boxShadow: "flareGlow",
		},
		label: {
			fontFamily: "mono",
			fontSize: "12px",
			lineHeight: "16px",
			textTransform: "uppercase",
			color: "text.muted",
		},
		workingOn: {
			paddingBottom: "18px",
			borderBottomWidth: "1px",
			borderBottomColor: "border.subtle",
		},
		project: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "20px",
			lineHeight: "26px",
			color: "text.primary",
		},
		note: {
			textStyle: "small",
			fontWeight: "400",
			color: "text.secondary",
		},
	},
});
