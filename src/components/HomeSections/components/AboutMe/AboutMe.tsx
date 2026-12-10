"use client";

import { HStack, VStack } from "@chakra-ui/react";
import { CurrentlyCard } from "@/components/HomeSections/components/AboutMe/components/CurrentlyCard";
import { Introduction } from "@/components/HomeSections/components/AboutMe/components/Introduction";
import { Loadout } from "@/components/HomeSections/components/AboutMe/components/Loadout";
import { Portrait } from "@/components/HomeSections/components/AboutMe/components/Portrait";
import { ProfileLinks } from "@/components/HomeSections/components/AboutMe/components/ProfileLinks";
import type { CommitStats } from "@/helpers/commitStats/commitStats";

type AboutMeProps = {
	commitStats: CommitStats | null;
};

export function AboutMe({ commitStats }: AboutMeProps) {
	return (
		<HStack alignItems="flex-start" gap="12" flexWrap="wrap">
			<Portrait />
			<VStack alignItems="stretch" flex="1 1 420px" minWidth="0" gap="7">
				<Introduction />
				<Loadout />
				<ProfileLinks />
			</VStack>
			<CurrentlyCard commitStats={commitStats} />
		</HStack>
	);
}
