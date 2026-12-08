import { defineTextStyles } from "@chakra-ui/react";

export const textStyles = defineTextStyles({
	display: {
		value: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "72px",
			lineHeight: "76px",
			letterSpacing: "-0.01em",
		},
	},
	h1: {
		value: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "48px",
			lineHeight: "54px",
		},
	},
	h2: {
		value: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "32px",
			lineHeight: "40px",
		},
	},
	h3: {
		value: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "24px",
			lineHeight: "32px",
		},
	},
	"body-large": {
		value: {
			fontFamily: "body",
			fontWeight: "400",
			fontSize: "18px",
			lineHeight: "28px",
		},
	},
	body: {
		value: {
			fontFamily: "body",
			fontWeight: "400",
			fontSize: "16px",
			lineHeight: "26px",
		},
	},
	small: {
		value: {
			fontFamily: "body",
			fontWeight: "500",
			fontSize: "14px",
			lineHeight: "22px",
		},
	},
	label: {
		value: {
			fontFamily: "mono",
			fontWeight: "500",
			fontSize: "12px",
			lineHeight: "16px",
			letterSpacing: "0.14em",
			textTransform: "uppercase",
		},
	},
	code: {
		value: {
			fontFamily: "mono",
			fontWeight: "400",
			fontSize: "14px",
			lineHeight: "22px",
		},
	},
});
