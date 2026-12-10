import { defineRecipe } from "@chakra-ui/react";

export const timelinePanelRecipe = defineRecipe({
	className: "timeline-panel",
	base: {
		position: "relative",
		paddingY: { base: "6", md: "10" },
		paddingStart: { base: "5", md: "8" },
		paddingEnd: { base: "5", md: "10" },
		borderWidth: "1px",
		borderColor: "border.strong",
		bg: "tag.work/7",
		backdropFilter: "blur(3px)",
	},
});
