import { defineRecipe } from "@chakra-ui/react";

export const timelineTagRecipe = defineRecipe({
	className: "timeline-tag",
	base: {
		display: "inline-flex",
		alignItems: "center",
		borderRadius: "full",
		fontWeight: "500",
		whiteSpace: "nowrap",
	},
	variants: {
		tag: {
			work: { bg: "tag.work/12", color: "tag.work" },
			gameDev: { bg: "tag.game-dev/12", color: "tag.game-dev" },
			education: { bg: "tag.education/12", color: "tag.education" },
		},
		size: {
			entry: {
				height: "24px",
				paddingX: "2.5",
				fontSize: "12px",
			},
			legend: {
				gap: "2",
				height: "28px",
				paddingX: "3",
				fontSize: "13px",
				_before: {
					content: '""',
					width: "7px",
					height: "7px",
					borderRadius: "full",
					bg: "currentColor",
				},
			},
		},
	},
	defaultVariants: {
		size: "entry",
	},
});
