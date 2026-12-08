"use client";

import { Box, HStack, useRecipe } from "@chakra-ui/react";
import { IconButton } from "@/components/IconButton/IconButton";
import { BlackHoleMark } from "@/components/SiteHeader/components/BlackHoleMark";
import { MenuIcon } from "@/components/SiteHeader/components/MenuIcon";
import { NavLink } from "@/components/SiteHeader/components/NavLink";
import { SectionLinkList } from "@/components/SiteHeader/components/SectionLinkList";
import { sectionIds } from "@/components/SiteHeader/helpers/sections";
import { useMobileMenu } from "@/components/SiteHeader/hooks/useMobileMenu";
import { useSectionInView } from "@/components/SiteHeader/hooks/useSectionInView";
import { headerBarRecipe } from "@/theme/recipes/headerBar";

export function SiteHeader() {
	const sectionIdInView = useSectionInView(sectionIds);
	const menu = useMobileMenu();
	const headerBar = useRecipe({ recipe: headerBarRecipe });

	return (
		<Box
			as="header"
			position="sticky"
			top="0"
			zIndex="sticky"
			paddingTop="6"
			paddingX="page-gutter"
		>
			<HStack
				as="nav"
				aria-label="Main"
				justifyContent="space-between"
				flexWrap="wrap"
				css={headerBar()}
				onKeyDown={menu.closeMenuOnEscape}
			>
				<NavLink href="/" variant="home" onClick={menu.closeMenu}>
					<BlackHoleMark />
					Björn Steenbeek
				</NavLink>
				<Box hideBelow="md">
					<SectionLinkList sectionIdInView={sectionIdInView} layout="inline" />
				</Box>
				<IconButton
					ref={menu.menuButtonRef}
					variant="hud"
					hideFrom="md"
					aria-label="Menu"
					aria-expanded={menu.isMenuOpen}
					aria-controls={menu.menuId}
					onClick={menu.toggleMenu}
				>
					<MenuIcon isMenuOpen={menu.isMenuOpen} />
				</IconButton>
				<Box
					id={menu.menuId}
					hidden={!menu.isMenuOpen}
					width="full"
					hideFrom="md"
				>
					<SectionLinkList
						sectionIdInView={sectionIdInView}
						layout="stacked"
						onFollowLink={menu.closeMenu}
					/>
				</Box>
			</HStack>
		</Box>
	);
}
