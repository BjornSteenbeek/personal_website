"use client";

import { chakra } from "@chakra-ui/react";
import { panelButtonRecipe } from "@/theme/recipes/panelButton";

export const PanelButton = chakra("button", panelButtonRecipe, {
	defaultProps: { type: "button" },
});
