import { defineSlotRecipe } from "@chakra-ui/react";

export const portraitRecipe = defineSlotRecipe({
	className: "portrait",
	slots: ["root", "image"],
	base: {
		root: {
			aspectRatio: "4 / 5",
			borderRadius: "lg",
			borderWidth: "1px",
			borderColor: "border.subtle",
			bg: "bg.deep",
		},
		image: {
			objectFit: "cover",
			objectPosition: "50% 30%",
			borderRadius: "11px",
		},
	},
});
