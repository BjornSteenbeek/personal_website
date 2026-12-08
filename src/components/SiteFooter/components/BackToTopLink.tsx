"use client";

import { chakra } from "@chakra-ui/react";
import type { MouseEvent } from "react";
import { pageTopId } from "@/components/PageTop/PageTop";
import { ArrowUpIcon } from "@/components/SiteFooter/components/ArrowUpIcon";
import { scrollToPageTop } from "@/components/SiteFooter/helpers/scrollToPageTop";
import { footerLinkRecipe } from "@/theme/recipes/footerLink";

const FooterLink = chakra("a", footerLinkRecipe);

function goBackToTop(event: MouseEvent<HTMLAnchorElement>) {
	const pageTop = document.getElementById(pageTopId);
	if (!pageTop) {
		return;
	}
	event.preventDefault();
	scrollToPageTop(pageTop);
}

export function BackToTopLink() {
	return (
		<FooterLink href={`#${pageTopId}`} onClick={goBackToTop}>
			Back to top
			<ArrowUpIcon />
		</FooterLink>
	);
}
