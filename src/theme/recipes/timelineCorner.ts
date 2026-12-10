import { defineRecipe } from "@chakra-ui/react";

const cornerOffset = "-1px";
const cornerBorderWidth = "2px";

export const timelineCornerRecipe = defineRecipe({
	className: "timeline-corner",
	base: {
		position: "absolute",
		width: "28px",
		height: "28px",
		borderWidth: "0",
		borderStyle: "solid",
		borderColor: "accent",
		pointerEvents: "none",
	},
	variants: {
		placement: {
			topStart: {
				top: cornerOffset,
				insetStart: cornerOffset,
				borderTopWidth: cornerBorderWidth,
				borderInlineStartWidth: cornerBorderWidth,
			},
			topEnd: {
				top: cornerOffset,
				insetEnd: cornerOffset,
				borderTopWidth: cornerBorderWidth,
				borderInlineEndWidth: cornerBorderWidth,
			},
			bottomStart: {
				bottom: cornerOffset,
				insetStart: cornerOffset,
				borderBottomWidth: cornerBorderWidth,
				borderInlineStartWidth: cornerBorderWidth,
			},
			bottomEnd: {
				bottom: cornerOffset,
				insetEnd: cornerOffset,
				borderBottomWidth: cornerBorderWidth,
				borderInlineEndWidth: cornerBorderWidth,
			},
		},
	},
});
