import { defineRecipe } from "@chakra-ui/react";

export const heroLinkRecipe = defineRecipe({
	className: "hero-link",
	base: {
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		gap: "2.5",
		height: "52px",
		paddingX: "6",
		borderRadius: "md",
		fontFamily: "heading",
		fontWeight: "600",
		fontSize: "17px",
		textDecoration: "none",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
	},
	variants: {
		variant: {
			primary: {
				bg: "action.primary",
				color: "action.on-primary",
				_hover: { bg: "action.primary-hover" },
				_active: { bg: "action.primary-pressed" },
			},
			secondary: {
				borderWidth: "1px",
				borderColor: "void.600",
				bg: "bg.canvas/60",
				color: "text.primary",
				_hover: { borderColor: "void.400" },
			},
		},
	},
	defaultVariants: {
		variant: "primary",
	},
});
