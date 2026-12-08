"use client";

import { Box, chakra, Flex, Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { type KeyboardEvent, useId, useRef, useState } from "react";
import { BlackHoleMark } from "@/components/SiteHeader/BlackHoleMark";
import { FOCUS_RING } from "@/components/SiteHeader/focusRing";
import { MenuIcon } from "@/components/SiteHeader/MenuIcon";
import { SectionLink } from "@/components/SiteHeader/SectionLink";
import { SECTIONS } from "@/components/SiteHeader/sections";
import { useSectionInView } from "@/components/SiteHeader/useSectionInView";

const HOME_HREF = "/";
const SECTION_IDS = SECTIONS.map((section) => section.id);
const MENU_BREAKPOINT = "md";
const HEADER_BAR_SHADOW =
	"inset 0 -1px 0 rgba(255, 90, 54, 0.35), 0 10px 40px rgba(142, 27, 6, 0.30)";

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
			{SECTIONS.map((section) => (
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
	const sectionIdInView = useSectionInView(SECTION_IDS);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const menuId = useId();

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
				paddingY="3"
				paddingLeft="5"
				paddingRight="4"
				borderRadius="lg"
				borderWidth="1px"
				borderColor="border.header"
				bg="bg.header/88"
				boxShadow={HEADER_BAR_SHADOW}
				backdropFilter="blur(8px)"
				onKeyDown={closeMenuOnEscape}
			>
				<Link
					asChild
					display="flex"
					alignItems="center"
					gap="3"
					color="text.primary"
					textDecoration="none"
					_hover={{ textDecoration: "none", color: "text.primary" }}
					_focusVisible={FOCUS_RING}
				>
					<NextLink href={HOME_HREF} onClick={closeMenu}>
						<BlackHoleMark />
						<Box
							as="span"
							fontFamily="heading"
							fontWeight="700"
							fontSize="18px"
							letterSpacing="0.02em"
						>
							Björn Steenbeek
						</Box>
					</NextLink>
				</Link>
				<Box hideBelow={MENU_BREAKPOINT}>
					<SectionLinkList sectionIdInView={sectionIdInView} direction="row" />
				</Box>
				<chakra.button
					ref={menuButtonRef}
					type="button"
					hideFrom={MENU_BREAKPOINT}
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
					_focusVisible={FOCUS_RING}
				>
					<MenuIcon isMenuOpen={isMenuOpen} />
				</chakra.button>
				<Box
					id={menuId}
					hidden={!isMenuOpen}
					width="full"
					hideFrom={MENU_BREAKPOINT}
				>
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
