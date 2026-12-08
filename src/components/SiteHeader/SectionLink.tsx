"use client";

import { Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { FOCUS_RING } from "@/components/SiteHeader/focusRing";
import { type Section, sectionHref } from "@/components/SiteHeader/sections";

type SectionLinkProps = {
	section: Section;
	isInView: boolean;
	onFollow?: () => void;
};

export function SectionLink({ section, isInView, onFollow }: SectionLinkProps) {
	return (
		<Link
			asChild
			display="block"
			paddingY="3"
			paddingX="3.5"
			fontSize="15px"
			fontWeight="500"
			color={isInView ? "text.primary" : "text.on-header"}
			textDecoration="none"
			borderBottomWidth="2px"
			borderBottomColor={isInView ? "action.primary" : "transparent"}
			_hover={{ textDecoration: "none", color: "text.primary" }}
			_focusVisible={FOCUS_RING}
		>
			<NextLink
				href={sectionHref(section)}
				aria-current={isInView ? "location" : undefined}
				onClick={onFollow}
			>
				{section.label}
			</NextLink>
		</Link>
	);
}
