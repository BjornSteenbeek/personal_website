"use client";

import { HStack, VStack } from "@chakra-ui/react";
import { SectionLink } from "@/components/SiteHeader/components/SectionLink";
import { sections } from "@/components/SiteHeader/helpers/sections";

type SectionLinkListProps = {
	sectionIdInView: string | null;
	layout: "inline" | "stacked";
	onFollowLink?: () => void;
};

export function SectionLinkList({
	sectionIdInView,
	layout,
	onFollowLink,
}: SectionLinkListProps) {
	const Stack = layout === "inline" ? HStack : VStack;
	return (
		<Stack as="ul" alignItems="stretch" gap="0.5">
			{sections.map((section) => (
				<li key={section.id}>
					<SectionLink
						section={section}
						isInView={section.id === sectionIdInView}
						onFollow={onFollowLink}
					/>
				</li>
			))}
		</Stack>
	);
}
