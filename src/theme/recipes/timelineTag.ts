import { defineRecipe } from "@chakra-ui/react";

export const timelineTagRecipe = defineRecipe({
	className: "timeline-tag",
	base: {
		display: "inline-flex",
		alignItems: "center",
		height: "24px",
		paddingX: "2.5",
		borderRadius: "full",
		fontSize: "12px",
		fontWeight: "500",
		whiteSpace: "nowrap",
	},
	variants: {
		tag: {
			work: { bg: "tag.work/12", color: "tag.work" },
			gameDev: { bg: "tag.game-dev/12", color: "tag.game-dev" },
			education: { bg: "tag.education/12", color: "tag.education" },
		},
	},
});
