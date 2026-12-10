import { defineRecipe } from "@chakra-ui/react";

export const hudButtonRecipe = defineRecipe({
	className: "hud-button",
	base: {
		display: "inline-flex",
		alignItems: "center",
		gap: "2",
		height: "11",
		paddingX: "3.5",
		borderRadius: "md",
		borderWidth: "1px",
		fontFamily: "mono",
		fontSize: "12px",
		letterSpacing: "0.12em",
		textTransform: "uppercase",
		cursor: "pointer",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_disabled: {
			opacity: "0.45",
			cursor: "not-allowed",
		},
	},
	variants: {
		variant: {
			quiet: {
				borderColor: "void.700",
				bg: "void.950/70",
				color: "text.secondary",
				_hover: {
					borderColor: "void.600",
					color: "text.primary",
				},
			},
			solar: {
				paddingX: "4",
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
		variant: "quiet",
	},
});
