import { defineTokens } from "@chakra-ui/react";

export const shadowTokens = defineTokens.shadows({
	header: {
		value:
			"inset 0 -1px 0 rgba(255, 90, 54, 0.35), 0 10px 40px rgba(142, 27, 6, 0.30)",
	},
	flareGlow: {
		value: "0 0 10px {colors.flare.400}",
	},
	roundOver: {
		value: "0 0 40px rgba(142, 27, 6, 0.35)",
	},
	timelineGlow: {
		value: "0 0 12px rgba(232, 163, 23, 0.7)",
	},
});
