import { defineRecipe } from "@chakra-ui/react";

export const panelButtonRecipe = defineRecipe({
	className: "panel-button",
	base: {
		display: "inline-flex",
		alignItems: "center",
		height: "11",
		paddingX: "18px",
		borderRadius: "md",
		borderWidth: "1px",
		bg: "transparent",
		fontFamily: "heading",
		fontWeight: "600",
		fontSize: "15px",
		cursor: "pointer",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
	},
	variants: {
		variant: {
			solar: {
				borderColor: "solar.500",
				color: "solar.300",
				_hover: { bg: "solar.500/12" },
			},
			outline: {
				borderColor: "void.600",
				color: "text.primary",
				_hover: { borderColor: "void.400" },
			},
			filled: {
				height: "12",
				paddingX: "5",
				borderColor: "solar.400",
				bg: "solar.400",
				color: "void.950",
				fontSize: "16px",
				_hover: { bg: "solar.300", borderColor: "solar.300" },
				_disabled: { opacity: "0.6", cursor: "progress" },
			},
		},
	},
	defaultVariants: {
		variant: "outline",
	},
});
