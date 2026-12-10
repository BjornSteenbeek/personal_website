import { defineSlotRecipe } from "@chakra-ui/react";

export const timelineEntryRecipe = defineSlotRecipe({
	className: "timeline-entry",
	slots: ["root", "period", "dot", "line", "title", "text"],
	base: {
		root: {
			paddingBottom: "8",
			_last: { paddingBottom: "0" },
		},
		period: {
			fontFamily: "mono",
			fontSize: "13px",
			lineHeight: "24px",
		},
		dot: {
			flexShrink: "0",
			width: "14px",
			height: "14px",
			marginTop: "5px",
			borderRadius: "full",
		},
		line: {
			flexGrow: "1",
			width: "2px",
			bg: "flare.800",
		},
		title: {
			fontFamily: "heading",
			fontWeight: "600",
			fontSize: "18px",
			lineHeight: "24px",
			color: "accent",
		},
		text: {
			fontSize: "15px",
			lineHeight: "24px",
			color: "text.secondary",
		},
	},
	variants: {
		marker: {
			highlighted: {
				period: { color: "solar.400" },
				dot: { bg: "solar.400", boxShadow: "timelineGlow" },
			},
			ongoing: {
				period: { color: "solar.400" },
				dot: { bg: "currentColor" },
			},
			past: {
				period: { color: "text.muted" },
				dot: {
					borderWidth: "2px",
					borderColor: "flare.600",
					bg: "bg.surface",
				},
			},
		},
		tag: {
			work: { dot: { color: "tag.work" } },
			gameDev: { dot: { color: "tag.game-dev" } },
			education: { dot: { color: "tag.education" } },
		},
	},
});
