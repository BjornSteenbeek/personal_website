"use client";

import { Box, HStack, useRecipe, VStack } from "@chakra-ui/react";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { IconButton } from "@/components/IconButton/IconButton";
import { BlackHoleMark } from "@/components/SiteHeader/BlackHoleMark";
import { MenuIcon } from "@/components/SiteHeader/MenuIcon";
import { NavLink } from "@/components/SiteHeader/NavLink";
import { SectionLink } from "@/components/SiteHeader/SectionLink";
import { sections } from "@/components/SiteHeader/sections";
import { useSectionInView } from "@/components/SiteHeader/useSectionInView";
import { headerBarRecipe } from "@/theme/recipes/headerBar";

const sectionIds = sections.map((section) => section.id);

type SectionLinkListProps = {
	sectionIdInView: string | null;
	layout: "inline" | "stacked";
	onFollowLink?: () => void;
};

function SectionLinkList({
	sectionIdInView,
	layout,
	onFollowLink,
}: SectionLinkListProps) {
	const Stack = layout === "inline" ? HStack : VStack;
	return (
		<Stack
			as="ul"
			alignItems="stretch"
			listStyle="none"
			margin="0"
			padding="0"
			gap="0.5"
		>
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

export function SiteHeader() {
	const sectionIdInView = useSectionInView(sectionIds);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const menuId = useId();
	const headerBar = useRecipe({ recipe: headerBarRecipe });

	function toggleMenu() {
		setIsMenuOpen((wasMenuOpen) => !wasMenuOpen);
	}

	function closeMenu() {
		setIsMenuOpen(false);
	}

	function closeMenuOnEscape(event: KeyboardEvent) {
		if (event.key !== "Escape" || !isMenuOpen) {
			return;
		}
		closeMenu();
		menuButtonRef.current?.focus();
	}

	return (
		<Box
			as="header"
			position="sticky"
			top="0"
			zIndex="sticky"
			paddingTop="6"
			paddingX="clamp(20px, 5vw, 80px)"
		>
			<HStack
				as="nav"
				aria-label="Main"
				justifyContent="space-between"
				flexWrap="wrap"
				gap="4"
				css={headerBar()}
				onKeyDown={closeMenuOnEscape}
			>
				<NavLink href="/" variant="home" onClick={closeMenu}>
					<BlackHoleMark />
					Björn Steenbeek
				</NavLink>
				<Box hideBelow="md">
					<SectionLinkList sectionIdInView={sectionIdInView} layout="inline" />
				</Box>
				<IconButton
					ref={menuButtonRef}
					hideFrom="md"
					aria-label="Menu"
					aria-expanded={isMenuOpen}
					aria-controls={menuId}
					onClick={toggleMenu}
				>
					<MenuIcon isMenuOpen={isMenuOpen} />
				</IconButton>
				<Box id={menuId} hidden={!isMenuOpen} width="full" hideFrom="md">
					<SectionLinkList
						sectionIdInView={sectionIdInView}
						layout="stacked"
						onFollowLink={closeMenu}
					/>
				</Box>
			</HStack>
		</Box>
	);
}
