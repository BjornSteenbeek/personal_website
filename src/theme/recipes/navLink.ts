import { defineRecipe } from "@chakra-ui/react";

export const navLinkRecipe = defineRecipe({
	className: "nav-link",
	base: {
		display: "flex",
		alignItems: "center",
		textDecoration: "none",
		borderRadius: "sm",
		focusVisibleRing: "outside",
		focusRingOffset: "3px",
		_hover: { color: "text.primary" },
	},
	variants: {
		variant: {
			home: {
				gap: "3",
				color: "text.primary",
				fontFamily: "heading",
				fontWeight: "700",
				fontSize: "18px",
				letterSpacing: "0.02em",
			},
			section: {
				paddingY: "3",
				paddingX: "3.5",
				fontSize: "15px",
				fontWeight: "500",
				color: "text.on-header",
				borderBottomWidth: "2px",
				borderBottomColor: "transparent",
				"&[aria-current]": {
					color: "text.primary",
					borderBottomColor: "action.primary",
				},
			},
		},
	},
	defaultVariants: {
		variant: "section",
	},
});
