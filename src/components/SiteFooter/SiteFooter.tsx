import { HStack, Text } from "@chakra-ui/react";
import { BlackHoleMark } from "@/components/BlackHoleMark/BlackHoleMark";
import { BackToTopLink } from "@/components/SiteFooter/components/BackToTopLink";
import { CurrentYear } from "@/components/SiteFooter/components/CurrentYear";
import { FooterBar } from "@/components/SiteFooter/components/FooterBar";

export function SiteFooter() {
	return (
		<FooterBar marginTop="auto">
			<HStack
				maxWidth="1280px"
				marginX="auto"
				justifyContent="space-between"
				flexWrap="wrap"
				gap="4"
			>
				<HStack gap="3">
					<BlackHoleMark size="sm" />
					<Text>
						© <CurrentYear yearWhenRendered={new Date().getFullYear()} /> Björn
						Steenbeek · Built with too many asteroids and one black hole.
					</Text>
				</HStack>
				<BackToTopLink />
			</HStack>
		</FooterBar>
	);
}
