"use client";

import { chakra } from "@chakra-ui/react";
import { hudButtonRecipe } from "@/theme/recipes/hudButton";

export const HudButton = chakra("button", hudButtonRecipe, {
	defaultProps: { type: "button" },
});
