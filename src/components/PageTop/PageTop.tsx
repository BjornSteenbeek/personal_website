"use client";

import { chakra } from "@chakra-ui/react";
import { pageTopRecipe } from "@/theme/recipes/pageTop";

export const pageTopId = "top";

const PageTopAnchor = chakra("div", pageTopRecipe);

export function PageTop() {
	return <PageTopAnchor id={pageTopId} tabIndex={-1} />;
}
