"use client";

import { chakra } from "@chakra-ui/react";
import { iconButtonRecipe } from "@/theme/recipes/iconButton";

export const IconButton = chakra("button", iconButtonRecipe, {
	defaultProps: { type: "button" },
});
