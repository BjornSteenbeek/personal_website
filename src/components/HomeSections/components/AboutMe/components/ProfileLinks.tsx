import { chakra, HStack } from "@chakra-ui/react";
import { profileLinks } from "@/components/HomeSections/components/AboutMe/helpers/profileLinks";
import { profileLinkRecipe } from "@/theme/recipes/profileLink";

const ProfileLink = chakra("a", profileLinkRecipe);

export function ProfileLinks() {
	return (
		<HStack gap="3" flexWrap="wrap">
			{profileLinks.map((link) => (
				<ProfileLink
					key={link.label}
					href={link.href}
					target="_blank"
					rel="noopener noreferrer"
				>
					{link.label}
				</ProfileLink>
			))}
		</HStack>
	);
}
