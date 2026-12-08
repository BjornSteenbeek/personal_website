import { HStack, Text } from "@chakra-ui/react";
import { BlackHoleMark } from "@/components/BlackHoleMark/BlackHoleMark";
import { BackToTopLink } from "@/components/SiteFooter/components/BackToTopLink";
import { FooterBar } from "@/components/SiteFooter/components/FooterBar";
import { currentYear } from "@/components/SiteFooter/helpers/currentYear";

export function SiteFooter() {
	return (
		<FooterBar marginTop="auto">
			<HStack justifyContent="space-between" flexWrap="wrap" gap="4">
				<HStack gap="3">
					<BlackHoleMark size="sm" />
					<Text>
						© {currentYear()} Björn Steenbeek · Built with too many asteroids
						and one black hole.
					</Text>
				</HStack>
				<BackToTopLink />
			</HStack>
		</FooterBar>
	);
}
