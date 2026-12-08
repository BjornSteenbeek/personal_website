"use client";

import { Box, Flex, Link } from "@chakra-ui/react";
import NextLink from "next/link";
import { BlackHoleMark } from "@/components/SiteHeader/BlackHoleMark";
import { FOCUS_RING } from "@/components/SiteHeader/focusRing";
import { SECTIONS, sectionHref } from "@/components/SiteHeader/sections";

const HOME_HREF = "/";
const HEADER_BAR_SHADOW =
	"inset 0 -1px 0 rgba(255, 90, 54, 0.35), 0 10px 40px rgba(142, 27, 6, 0.30)";

export function SiteHeader() {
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
					<NextLink href={HOME_HREF}>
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
				<Flex
					as="ul"
					flexWrap="wrap"
					listStyle="none"
					margin="0"
					padding="0"
					gap="0.5"
				>
					{SECTIONS.map((section) => (
						<li key={section.id}>
							<Link
								asChild
								display="block"
								paddingY="3"
								paddingX="3.5"
								fontSize="15px"
								fontWeight="500"
								color="text.on-header"
								textDecoration="none"
								borderBottomWidth="2px"
								borderBottomColor="transparent"
								_hover={{ textDecoration: "none", color: "text.primary" }}
								_focusVisible={FOCUS_RING}
							>
								<NextLink href={sectionHref(section)}>{section.label}</NextLink>
							</Link>
						</li>
					))}
				</Flex>
			</Flex>
		</Box>
	);
}
