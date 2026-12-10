import { defineSlotRecipe } from "@chakra-ui/react";

export const leaderboardRowRecipe = defineSlotRecipe({
	className: "leaderboard-row",
	slots: ["rank", "name", "score"],
	base: {
		name: {
			color: "text.primary",
			whiteSpace: "nowrap",
			overflow: "hidden",
			textOverflow: "ellipsis",
		},
		score: {
			fontVariantNumeric: "tabular-nums",
		},
	},
	variants: {
		place: {
			first: {
				rank: { color: "solar.400" },
				score: { color: "solar.400" },
			},
			second: {
				rank: { color: "solar.200" },
				score: { color: "solar.200" },
			},
			third: {
				rank: { color: "flare.300" },
				score: { color: "flare.300" },
			},
			other: {
				rank: { color: "text.secondary" },
				score: { color: "text.secondary" },
			},
		},
	},
	defaultVariants: {
		place: "other",
	},
});
