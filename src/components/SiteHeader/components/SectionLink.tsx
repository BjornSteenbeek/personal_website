"use client";

import { NavLink } from "@/components/SiteHeader/components/NavLink";
import {
	type Section,
	sectionHref,
} from "@/components/SiteHeader/helpers/sections";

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
