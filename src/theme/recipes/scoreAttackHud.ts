import { defineSlotRecipe } from "@chakra-ui/react";

export const scoreAttackHudRecipe = defineSlotRecipe({
	className: "score-attack-hud",
	slots: [
		"root",
		"label",
		"combo",
		"score",
		"timeLeft",
		"timeTrack",
		"timeFill",
		"hint",
	],
	base: {
		root: {
			padding: "6",
			borderRadius: "lg",
			borderWidth: "1px",
			borderColor: "void.700",
			bg: "void.900/80",
			backdropFilter: "blur(6px)",
		},
		label: {
			textStyle: "label",
			color: "text.muted",
		},
		combo: {
			display: "inline-flex",
			alignItems: "center",
			height: "26px",
			paddingX: "2.5",
			borderRadius: "full",
			bg: "flare.400/16",
			color: "flare.300",
			fontFamily: "mono",
			fontSize: "13px",
		},
		score: {
			fontFamily: "heading",
			fontWeight: "700",
			fontSize: "64px",
			lineHeight: "1",
			letterSpacing: "0.02em",
			fontVariantNumeric: "tabular-nums",
			color: "text.primary",
		},
		timeLeft: {
			fontVariantNumeric: "tabular-nums",
		},
		timeTrack: {
			height: "2",
			borderRadius: "full",
			bg: "void.800",
			overflow: "hidden",
		},
		timeFill: {
			height: "full",
		},
		hint: {
			fontSize: "13px",
			lineHeight: "20px",
			color: "text.muted",
		},
	},
	variants: {
		urgency: {
			calm: {
				timeLeft: { color: "action.primary" },
				timeFill: { bg: "action.primary" },
			},
			runningOut: {
				timeLeft: { color: "accent" },
				timeFill: { bg: "accent" },
			},
		},
	},
	defaultVariants: {
		urgency: "calm",
	},
});
