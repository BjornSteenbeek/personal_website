import { defineSlotRecipe } from "@chakra-ui/react";

const count = {
	fontSize: "16px",
	fontVariantNumeric: "tabular-nums",
};

export const asteroidStatusRecipe = defineSlotRecipe({
	className: "asteroid-status",
	slots: ["root", "label", "brokenCount", "swallowedCount"],
	base: {
		root: {
			fontFamily: "mono",
			fontSize: "12px",
			letterSpacing: "0.12em",
			textTransform: "uppercase",
		},
		label: {
			color: "text.muted",
		},
		brokenCount: {
			...count,
			color: "action.primary",
		},
		swallowedCount: {
			...count,
			color: "accent",
		},
	},
});
