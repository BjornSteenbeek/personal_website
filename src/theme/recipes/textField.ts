import { defineSlotRecipe } from "@chakra-ui/react";

export const textFieldRecipe = defineSlotRecipe({
	className: "text-field",
	slots: ["label", "labelHint", "input", "helperText", "errorText"],
	base: {
		label: {
			fontSize: "14px",
			lineHeight: "20px",
			fontWeight: "600",
			color: "text.primary",
		},
		labelHint: {
			fontWeight: "400",
			color: "text.muted",
		},
		input: {
			flex: "1 1 200px",
			minWidth: "0",
			height: "12",
			paddingX: "14px",
			borderRadius: "sm",
			borderWidth: "1px",
			borderColor: "void.600",
			bg: "void.850",
			color: "text.primary",
			fontFamily: "mono",
			fontSize: "16px",
			focusVisibleRing: "outside",
			_placeholder: { color: "text.muted" },
			_invalid: { borderColor: "flare.400" },
		},
		helperText: {
			fontFamily: "mono",
			fontSize: "12px",
			color: "text.muted",
		},
		errorText: {
			fontSize: "14px",
			lineHeight: "20px",
			color: "flare.300",
		},
	},
});
