import { defineSlotRecipe } from "@chakra-ui/react";

export const devlogCardRecipe = defineSlotRecipe({
	className: "devlog-card",
	slots: [
		"root",
		"body",
		"number",
		"newBadge",
		"date",
		"title",
		"excerpt",
		"divider",
		"readingTime",
		"link",
	],
	base: {
		root: {
			display: "flex",
			flexDirection: "column",
			height: "100%",
			overflow: "hidden",
			borderWidth: "1px",
			borderColor: "border.subtle",
			borderRadius: "lg",
			bg: "bg.surface",
		},
		body: {
			flexGrow: 1,
			padding: "24px 28px 28px",
		},
		number: {
			textStyle: "label",
			color: "accent",
		},
		newBadge: {
			display: "inline-flex",
			alignItems: "center",
			height: "20px",
			paddingX: "2",
			borderRadius: "full",
			bg: "flare.400/16",
			color: "flare.300",
			fontSize: "11px",
			letterSpacing: "0.1em",
		},
		date: {
			fontFamily: "mono",
			fontSize: "12px",
			color: "text.muted",
		},
		title: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "24px",
			lineHeight: "30px",
		},
		excerpt: {
			fontSize: "15px",
			lineHeight: "24px",
			color: "text.secondary",
		},
		divider: {
			height: "1px",
			marginTop: "auto",
			bg: "border.subtle",
		},
		readingTime: {
			fontSize: "13px",
			fontWeight: "500",
			color: "text.muted",
		},
		link: {
			display: "inline-flex",
			alignItems: "center",
			alignSelf: "flex-start",
			gap: "2",
			height: "44px",
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "15px",
			color: "action.primary",
			textDecoration: "none",
			focusVisibleRing: "outside",
			_hover: { color: "action.primary-hover" },
		},
	},
	variants: {
		isNewest: {
			true: {
				root: { borderColor: "flare.800" },
			},
			false: {},
		},
	},
	defaultVariants: {
		isNewest: false,
	},
});
