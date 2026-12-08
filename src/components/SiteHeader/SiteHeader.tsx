"use client";

import { Box, chakra, Flex, useRecipe } from "@chakra-ui/react";
import { type KeyboardEvent, useId, useRef, useState } from "react";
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
	direction: "row" | "column";
	onFollowLink?: () => void;
};

function SectionLinkList({
	sectionIdInView,
	direction,
	onFollowLink,
}: SectionLinkListProps) {
	return (
		<Flex
			as="ul"
			direction={direction}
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
		</Flex>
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
			<Flex
				as="nav"
				aria-label="Main"
				alignItems="center"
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
					<SectionLinkList sectionIdInView={sectionIdInView} direction="row" />
				</Box>
				<chakra.button
					ref={menuButtonRef}
					type="button"
					hideFrom="md"
					aria-label="Menu"
					aria-expanded={isMenuOpen}
					aria-controls={menuId}
					onClick={toggleMenu}
					width="12"
					height="12"
					display="inline-flex"
					alignItems="center"
					justifyContent="center"
					borderRadius="md"
					borderWidth="1px"
					borderColor="void.600"
					bg="transparent"
					color="text.primary"
					cursor="pointer"
					focusVisibleRing="outside"
					focusRingOffset="3px"
				>
					<MenuIcon isMenuOpen={isMenuOpen} />
				</chakra.button>
				<Box id={menuId} hidden={!isMenuOpen} width="full" hideFrom="md">
					<SectionLinkList
						sectionIdInView={sectionIdInView}
						direction="column"
						onFollowLink={closeMenu}
					/>
				</Box>
			</Flex>
		</Box>
	);
}
