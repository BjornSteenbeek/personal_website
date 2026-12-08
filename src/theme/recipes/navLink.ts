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
				position: "relative",
				paddingY: "2",
				paddingX: "3",
				focusRingOffset: "0",
				fontSize: "15px",
				fontWeight: "500",
				color: "text.on-header",
				_after: {
					content: '""',
					position: "absolute",
					insetX: "0",
					bottom: "-2px",
					height: "2px",
				},
				"&[aria-current]": {
					color: "text.primary",
					_after: { bg: "action.primary" },
				},
			},
		},
	},
	defaultVariants: {
		variant: "section",
	},
});
