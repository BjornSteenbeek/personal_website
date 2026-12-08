"use client";

import { NavLink } from "@/components/SiteHeader/NavLink";
import { type Section, sectionHref } from "@/components/SiteHeader/sections";

type SectionLinkProps = {
	section: Section;
	isInView: boolean;
	onFollow?: () => void;
};

export function SectionLink({ section, isInView, onFollow }: SectionLinkProps) {
	return (
		<NavLink
			href={sectionHref(section)}
			aria-current={isInView ? "location" : undefined}
			onClick={onFollow}
		>
			{section.label}
		</NavLink>
	);
}
