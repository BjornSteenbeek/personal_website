import { defineRecipe } from "@chakra-ui/react";

export const iconButtonRecipe = defineRecipe({
	className: "icon-button",
	base: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: "md",
		borderWidth: "1px",
		cursor: "pointer",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
	},
	variants: {
		variant: {
			outline: {
				boxSize: "12",
				borderColor: "void.600",
				bg: "transparent",
				color: "text.primary",
			},
			ghost: {
				boxSize: "11",
				borderColor: "transparent",
				bg: "transparent",
				color: "text.secondary",
				_hover: { color: "text.primary" },
			},
			hud: {
				boxSize: "11",
				borderColor: "solar.500",
				bg: "solar.500/12",
				color: "solar.300",
				_hover: {
					borderColor: "solar.400",
					bg: "solar.400/22",
					color: "solar.200",
				},
			},
		},
	},
	defaultVariants: {
		variant: "outline",
	},
});
