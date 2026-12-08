import { gameDescription, gameName } from "@/helpers/game";

function describeGameInProgress(name: string | null) {
	if (!name) {
		return gameDescription;
	}
	return `${name}, ${gameDescription}`;
}

export function heroIntroduction(name: string | null = gameName) {
	return `Hi, I'm Björn. I build web apps at Enrise, and at night I'm making ${describeGameInProgress(name)}. Scroll for the devlog, the road so far and a bit about me.`;
}
