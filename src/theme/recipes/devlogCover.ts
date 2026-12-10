import { defineSlotRecipe } from "@chakra-ui/react";

const coverCornerInset = "10px";
const coverCornerLine = "2px solid {colors.accent}";

export const devlogCoverRecipe = defineSlotRecipe({
	className: "devlog-cover",
	slots: ["root", "image", "corner"],
	base: {
		root: {
			position: "relative",
			aspectRatio: "2 / 1",
			overflow: "hidden",
			borderBottomWidth: "1px",
			borderColor: "border.subtle",
			bg: "bg.canvas",
		},
		image: {
			width: "100%",
			height: "100%",
			objectFit: "cover",
		},
		corner: {
			position: "absolute",
			width: "14px",
			height: "14px",
			"&[data-corner^=top]": {
				top: coverCornerInset,
				borderTop: coverCornerLine,
			},
			"&[data-corner^=bottom]": {
				bottom: coverCornerInset,
				borderBottom: coverCornerLine,
			},
			"&[data-corner$=left]": {
				left: coverCornerInset,
				borderLeft: coverCornerLine,
			},
			"&[data-corner$=right]": {
				right: coverCornerInset,
				borderRight: coverCornerLine,
			},
		},
	},
	variants: {
		isNewest: {
			true: { root: { borderColor: "flare.800" } },
			false: {},
		},
	},
	defaultVariants: {
		isNewest: false,
	},
});
